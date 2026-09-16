from io import BytesIO
from tempfile import TemporaryDirectory

from django.contrib.auth import get_user_model
from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import Client, override_settings
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APIClient, APITestCase
from PIL import Image

from .models import Lease, MaintenanceRequest, Payment, Property, Tenant


class PropertyAPIAuthTests(APITestCase):
    def setUp(self):
        self.client = APIClient()
        self.user_model = get_user_model()

    def test_register_user_success(self):
        payload = {
            'username': 'alice',
            'email': 'alice@example.com',
            'password': 'securepass123',
            'role': 'buyer',
        }

        response = self.client.post('/api/register/', payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['username'], 'alice')
        self.assertTrue(self.user_model.objects.filter(username='alice').exists())

    def test_login_user_success(self):
        self.user_model.objects.create_user(username='bob', email='bob@example.com', password='pass12345')

        response = self.client.post('/api/login/', {'username': 'bob', 'password': 'pass12345'}, format='json')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['username'], 'bob')

    def test_csrf_token_allows_authenticated_post(self):
        self.user_model.objects.create_user(username='csrf-user', password='pass12345')
        client = Client(enforce_csrf_checks=True)
        self.assertTrue(client.login(username='csrf-user', password='pass12345'))

        missing_token_response = client.post(
            '/api/logout/',
            data='{}',
            content_type='application/json',
        )
        self.assertEqual(missing_token_response.status_code, status.HTTP_403_FORBIDDEN)

        token_response = client.get('/api/csrf/')
        csrf_token = token_response.json()['csrfToken']
        response = client.post(
            '/api/logout/',
            data='{}',
            content_type='application/json',
            HTTP_X_CSRFTOKEN=csrf_token,
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertFalse('_auth_user_id' in client.session)

    def test_owner_can_create_property(self):
        owner = self.user_model.objects.create_user(username='owner1', password='pass12345')
        owner.profile.role = 'owner'
        owner.profile.save()
        self.client.force_authenticate(user=owner)

        payload = {
            'title': 'Lake View Apartment',
            'location': 'Dhaka',
            'property_type': 'apartment',
            'price': '5500000',
            'bedrooms': 3,
            'bathrooms': 2,
            'area_sqft': 1200,
            'description': 'A modern apartment near the city center.',
            'amenities': ['parking', 'security', 'lift'],
            'is_featured': True,
        }

        response = self.client.post('/api/properties/create/', payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Property.objects.count(), 1)
        self.assertEqual(Property.objects.first().owner, owner)

    def test_non_owner_cannot_create_property(self):
        buyer = self.user_model.objects.create_user(username='buyer1', password='pass12345')
        buyer.profile.role = 'buyer'
        buyer.profile.save()
        self.client.force_authenticate(user=buyer)

        payload = {
            'title': 'Wrong Access Apartment',
            'location': 'Chittagong',
            'property_type': 'apartment',
            'price': '4500000',
            'bedrooms': 2,
            'bathrooms': 1,
            'area_sqft': 900,
        }

        response = self.client.post('/api/properties/create/', payload, format='json')

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_property_list_filtering(self):
        owner = self.user_model.objects.create_user(username='owner2', password='pass12345')
        owner.profile.role = 'owner'
        owner.profile.save()

        Property.objects.create(
            owner=owner,
            title='Property A',
            location='Dhaka',
            property_type='apartment',
            price=5000000,
            bedrooms=2,
            bathrooms=1,
            area_sqft=900,
        )
        Property.objects.create(
            owner=owner,
            title='Property B',
            location='Sylhet',
            property_type='house',
            price=8000000,
            bedrooms=3,
            bathrooms=2,
            area_sqft=1400,
        )

        response = self.client.get('/api/properties/?location=Dhaka&property_type=apartment&min_price=4000000&max_price=6000000')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['title'], 'Property A')

    def test_property_detail_returns_object(self):
        owner = self.user_model.objects.create_user(username='owner3', password='pass12345')
        owner.profile.role = 'owner'
        owner.profile.save()
        property_obj = Property.objects.create(
            owner=owner,
            title='Property C',
            location='Khulna',
            property_type='villa',
            price=7000000,
            bedrooms=4,
            bathrooms=3,
            area_sqft=1800,
        )

        response = self.client.get(f'/api/properties/{property_obj.pk}/')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['title'], 'Property C')

    def test_property_update_requires_allowed_user(self):
        owner = self.user_model.objects.create_user(username='owner4', password='pass12345')
        owner.profile.role = 'owner'
        owner.profile.save()
        other_user = self.user_model.objects.create_user(username='another', password='pass12345')

        property_obj = Property.objects.create(
            owner=owner,
            title='Old Title',
            location='Rajshahi',
            property_type='house',
            price=4500000,
            bedrooms=2,
            bathrooms=1,
            area_sqft=1000,
        )

        self.client.force_authenticate(user=other_user)
        response = self.client.put(f'/api/properties/{property_obj.pk}/update/', {'title': 'Hacked Title'}, format='json')

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        property_obj.refresh_from_db()
        self.assertEqual(property_obj.title, 'Old Title')

    def test_tenant_and_lease_can_be_created_by_owner(self):
        owner = self.user_model.objects.create_user(username='owner5', password='pass12345')
        owner.profile.role = 'owner'
        owner.profile.save()
        self.client.force_authenticate(user=owner)

        property_obj = Property.objects.create(
            owner=owner,
            title='Lease Property',
            location='Cumilla',
            property_type='apartment',
            price=6000000,
            bedrooms=2,
            bathrooms=1,
            area_sqft=950,
        )
        tenant_response = self.client.post('/api/tenants/', {
            'full_name': 'Rahim Uddin',
            'phone': '01700000000',
            'email': 'rahim@example.com',
        }, format='json')
        self.assertEqual(tenant_response.status_code, status.HTTP_201_CREATED)

        lease_response = self.client.post('/api/leases/', {
            'property': property_obj.id,
            'tenant': tenant_response.data['id'],
            'start_date': '2026-09-01',
            'end_date': '2027-09-01',
            'rent_amount': '25000',
            'status': 'active',
        }, format='json')

        self.assertEqual(lease_response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(lease_response.data['property_title'], 'Lease Property')

    def test_payment_and_maintenance_request_workflow(self):
        owner = self.user_model.objects.create_user(username='owner6', password='pass12345')
        owner.profile.role = 'owner'
        owner.profile.save()
        buyer = self.user_model.objects.create_user(username='buyer2', password='pass12345')
        buyer.profile.role = 'buyer'
        buyer.profile.save()

        property_obj = Property.objects.create(
            owner=owner,
            title='Payment Property',
            location='Barishal',
            property_type='house',
            price=7000000,
            bedrooms=3,
            bathrooms=2,
            area_sqft=1400,
        )

        self.client.force_authenticate(user=owner)
        tenant_response = self.client.post('/api/tenants/', {
            'full_name': 'Karim Khan',
            'phone': '01800000000',
            'email': 'karim@example.com',
        }, format='json')

        self.assertEqual(tenant_response.status_code, status.HTTP_201_CREATED)

        lease_response = self.client.post('/api/leases/', {
            'property': property_obj.id,
            'tenant': tenant_response.data['id'],
            'start_date': '2026-08-01',
            'end_date': '2027-08-01',
            'rent_amount': '30000',
            'status': 'active',
        }, format='json')

        payment_response = self.client.post('/api/payments/', {
            'lease': lease_response.data['id'],
            'amount': '30000',
            'payment_date': '2026-09-01',
            'method': 'bank',
            'status': 'paid',
        }, format='json')
        self.assertEqual(payment_response.status_code, status.HTTP_201_CREATED)

        self.client.force_authenticate(user=buyer)
        maintenance_response = self.client.post('/api/maintenance/', {
            'property': property_obj.id,
            'tenant': tenant_response.data['id'],
            'issue': 'Water leakage',
            'description': 'Leakage in bedroom bathroom pipe.',
            'status': 'pending',
        }, format='json')

        self.assertEqual(maintenance_response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(maintenance_response.data['issue'], 'Water leakage')

    def test_dashboard_returns_summary_stats(self):
        owner = self.user_model.objects.create_user(username='adminowner', password='pass12345')
        owner.profile.role = 'admin'
        owner.profile.save()
        self.client.force_authenticate(user=owner)

        property_obj = Property.objects.create(
            owner=owner,
            title='Dashboard Property',
            location='Narayanganj',
            property_type='commercial',
            price=12000000,
            bedrooms=4,
            bathrooms=3,
            area_sqft=2200,
        )
        tenant = Tenant.objects.create(full_name='Ayesha', phone='01900000000', email='ayesha@example.com')
        lease = Lease.objects.create(
            property=property_obj,
            tenant=tenant,
            start_date='2026-01-01',
            end_date='2027-01-01',
            rent_amount=50000,
            status='active',
        )
        Payment.objects.create(
            lease=lease,
            amount=50000,
            payment_date='2026-09-01',
            method='bank',
            status='paid',
        )
        MaintenanceRequest.objects.create(
            property=property_obj,
            tenant=tenant,
            issue='Elevator issue',
            description='Lift not working',
            status='pending',
        )

        response = self.client.get('/api/dashboard/')

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['summary']['total_properties'], 1)
        self.assertEqual(response.data['summary']['total_tenants'], 1)
        self.assertEqual(response.data['summary']['active_leases'], 1)
        self.assertEqual(response.data['summary']['pending_maintenance'], 1)
        self.assertEqual(response.data['summary']['total_rent_collected'], '50000.00')


class TeamAndBlogAPITests(APITestCase):
    def setUp(self):
        self.client = APIClient()

    def test_team_and_blog_endpoints(self):
        from .models import BlogPost, ExecutiveTeamMember
        ExecutiveTeamMember.objects.create(
            name='Test Exec',
            role_title='CEO',
            bio='Test bio',
            display_order=1,
        )
        BlogPost.objects.create(
            title='Test Blog',
            slug='test-blog',
            excerpt='Test excerpt',
            content='Test content',
            category='Market Trends',
            author_name='Author',
        )

        team_resp = self.client.get('/api/team/')
        self.assertEqual(team_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(len(team_resp.data), 1)
        self.assertEqual(team_resp.data[0]['name'], 'Test Exec')

        blog_resp = self.client.get('/api/blogs/')
        self.assertEqual(blog_resp.status_code, status.HTTP_200_OK)
        self.assertEqual(len(blog_resp.data), 1)
        self.assertEqual(blog_resp.data[0]['title'], 'Test Blog')


class ImageUploadAPITests(APITestCase):
    def setUp(self):
        self.media_directory = TemporaryDirectory()
        self.addCleanup(self.media_directory.cleanup)
        self.media_settings = override_settings(MEDIA_ROOT=self.media_directory.name)
        self.media_settings.enable()
        self.addCleanup(self.media_settings.disable)
        self.client = APIClient()

    @staticmethod
    def image_file(name):
        content = BytesIO()
        Image.new('RGB', (2, 2), color='white').save(content, format='PNG')
        return SimpleUploadedFile(name, content.getvalue(), content_type='image/png')

    def test_property_cover_and_gallery_accept_uploaded_files(self):
        user = get_user_model().objects.create_user(username='property_owner', password='pass12345')
        user.profile.role = 'owner'
        user.profile.save()
        self.client.force_authenticate(user=user)

        response = self.client.post('/api/properties/create/', {
            'title': 'Uploaded Images Property',
            'location': 'Dhaka',
            'property_type': 'apartment',
            'price': '5000000',
            'image': self.image_file('cover.png'),
            'gallery_images': [self.image_file('gallery-1.png'), self.image_file('gallery-2.png')],
        }, format='multipart')

        self.assertEqual(response.status_code, status.HTTP_201_CREATED, response.data)
        property_obj = Property.objects.get(title='Uploaded Images Property')
        self.assertTrue(property_obj.image.name)
        self.assertEqual(property_obj.uploaded_images.count(), 2)
        self.assertEqual(len(response.data['images']), 3)

    def test_blog_and_team_accept_uploaded_portraits(self):
        admin = get_user_model().objects.create_superuser(
            username='image_admin', email='image-admin@example.com', password='pass12345',
        )
        self.client.force_authenticate(user=admin)

        blog_response = self.client.post('/api/blogs/', {
            'title': 'Uploaded Blog',
            'slug': 'uploaded-blog',
            'excerpt': 'Excerpt',
            'content': 'Content',
            'category': 'News',
            'author_name': 'Admin',
            'image': self.image_file('blog.png'),
        }, format='multipart')
        self.assertEqual(blog_response.status_code, status.HTTP_201_CREATED, blog_response.data)
        self.assertTrue(blog_response.data['image'])

        team_response = self.client.post('/api/team/', {
            'name': 'Uploaded Executive',
            'role_title': 'CEO',
            'bio': 'Bio',
            'image': self.image_file('team.png'),
        }, format='multipart')
        self.assertEqual(team_response.status_code, status.HTTP_201_CREATED, team_response.data)
        self.assertTrue(team_response.data['image'])
