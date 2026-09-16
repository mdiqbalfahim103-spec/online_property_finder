import datetime
from django.contrib.auth.models import User
from django.core.management.base import BaseCommand
from properties.models import Lease, MaintenanceRequest, Payment, Property, Tenant, UserProfile


class Command(BaseCommand):
    help = 'Seeds database with sample properties, users, tenants, leases, and maintenance requests'

    def handle(self, *args, **options):
        self.stdout.write('Seeding sample data...')

        # 1. Create or get Admin
        admin_user, _ = User.objects.get_or_create(username='admin', defaults={'email': 'admin@propertyfinder.com', 'first_name': 'System', 'last_name': 'Admin'})
        admin_user.set_password('admin1234')
        admin_user.is_staff = True
        admin_user.is_superuser = True
        admin_user.save()
        admin_user.profile.role = 'admin'
        admin_user.profile.phone = '+8801700000001'
        admin_user.profile.address = 'Gulshan-2, Dhaka'
        admin_user.profile.save()

        # 2. Create Owner
        owner_user, _ = User.objects.get_or_create(username='owner_john', defaults={'email': 'john@realestate.com', 'first_name': 'John', 'last_name': 'Doe'})
        owner_user.set_password('owner1234')
        owner_user.save()
        owner_user.profile.role = 'owner'
        owner_user.profile.phone = '+8801811112233'
        owner_user.profile.address = 'Banani, Dhaka'
        owner_user.profile.save()

        # 3. Create Agent
        agent_user, _ = User.objects.get_or_create(username='agent_sarah', defaults={'email': 'sarah@primeproperties.com', 'first_name': 'Sarah', 'last_name': 'Khan'})
        agent_user.set_password('agent1234')
        agent_user.save()
        agent_user.profile.role = 'agent'
        agent_user.profile.phone = '+8801922334455'
        agent_user.profile.address = 'Agrabad, Chittagong'
        agent_user.profile.save()

        # 4. Create Tenant User
        tenant_user, _ = User.objects.get_or_create(username='tenant_alex', defaults={'email': 'alex@gmail.com', 'first_name': 'Alex', 'last_name': 'Rahman'})
        tenant_user.set_password('tenant1234')
        tenant_user.save()
        tenant_user.profile.role = 'buyer'
        tenant_user.profile.phone = '+8801633445566'
        tenant_user.profile.address = 'Dhanmondi, Dhaka'
        tenant_user.profile.save()

        # 5. Create Properties
        # 5. Create Properties (10 rich properties with high-res architecture photos and full galleries)
        properties_data = [
            {
                'title': 'Luxury Lakeview 3-Bedroom Apartment',
                'owner': owner_user,
                'location': 'Gulshan-1, Dhaka',
                'property_type': 'apartment',
                'price': 65000.00,
                'bedrooms': 3,
                'bathrooms': 3,
                'area_sqft': 2100,
                'description': 'Stunning modern apartment overlooking the lake with dedicated security, lift, and underground car parking. Floor-to-ceiling windows flood the living area with natural morning light.',
                'amenities': ['Lake View', '24/7 Generator', 'Underground Parking', 'Security Guards', 'Elevator', 'Gym Access'],
                'image_url': 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
                ],
                'is_featured': True,
            },
            {
                'title': 'Spacious Modern Family House',
                'owner': owner_user,
                'location': 'Uttara Sector 7, Dhaka',
                'property_type': 'house',
                'price': 95000.00,
                'bedrooms': 4,
                'bathrooms': 4,
                'area_sqft': 3200,
                'description': 'Contemporary duplex house with rooftop garden, servant quarters, and quiet residential surroundings. Perfect for multi-generational living.',
                'amenities': ['Rooftop Garden', 'Private Garage', 'CCTV Monitoring', 'Solar Power Backup', 'Dedicated Study Room'],
                'image_url': 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
                    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
                ],
                'is_featured': True,
            },
            {
                'title': 'Prime Commercial Office Floor',
                'owner': agent_user,
                'location': 'Agrabad C/A, Chittagong',
                'property_type': 'office',
                'price': 120000.00,
                'bedrooms': 0,
                'bathrooms': 2,
                'area_sqft': 2800,
                'description': 'Open plan corporate office space with high-speed fiber internet infrastructure, centralized AC, and executive conference facilities.',
                'amenities': ['Central AC', 'High-Speed Elevators', 'Conference Hall', 'Fire Suppression', 'Access Control Card'],
                'image_url': 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
                ],
                'is_featured': False,
            },
            {
                'title': 'Cozy 2-Bedroom City Flat',
                'owner': owner_user,
                'location': 'Dhanmondi 27, Dhaka',
                'property_type': 'apartment',
                'price': 38000.00,
                'bedrooms': 2,
                'bathrooms': 2,
                'area_sqft': 1250,
                'description': 'Convenient central location close to universities, hospitals, and shopping centers. Ideal for small families or working professionals.',
                'amenities': ['Gas Line', 'Generator Backup', 'Intercom', '24/7 Water', 'South-Facing Balcony'],
                'image_url': 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
                ],
                'is_featured': False,
            },
            {
                'title': 'Scenic Hillside Holiday Villa',
                'owner': agent_user,
                'location': 'Zindabazar, Sylhet',
                'property_type': 'villa',
                'price': 180000.00,
                'bedrooms': 5,
                'bathrooms': 5,
                'area_sqft': 4500,
                'description': 'Luxurious resort-style villa nestled near scenic hills, featuring manicured lawn, private infinity pool, and dedicated caretaker cottage.',
                'amenities': ['Private Swimming Pool', 'Landscaped Garden', 'BBQ Area', 'Guest House', 'Security System'],
                'image_url': 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
                ],
                'is_featured': True,
            },
            {
                'title': 'High Street Retail Showroom Space',
                'owner': agent_user,
                'location': 'GEC Circle, Chittagong',
                'property_type': 'commercial',
                'price': 150000.00,
                'bedrooms': 0,
                'bathrooms': 1,
                'area_sqft': 1900,
                'description': 'Road-facing commercial space with maximum foot-traffic visibility, large display glass, and dedicated loading dock.',
                'amenities': ['Glass Frontage', 'Customer Parking', 'Three Phase Electricity', 'Security Shutter'],
                'image_url': 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
                ],
                'is_featured': False,
            },
            {
                'title': 'The Lexington Luxury Villa',
                'owner': agent_user,
                'location': 'Sunset Boulevard, Sylhet',
                'property_type': 'villa',
                'price': 165000.00,
                'bedrooms': 4,
                'bathrooms': 4,
                'area_sqft': 3800,
                'description': 'Spectacular architectural estate featuring minimalist glass pavilions, expansive sun terrace, and panoramic views.',
                'amenities': ['Infinity Pool', 'Smart Home Automation', 'Wine Cellar', 'Designer Kitchen', 'EV Charger'],
                'image_url': 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
                ],
                'is_featured': True,
            },
            {
                'title': 'Crestwood Modern Estate',
                'owner': owner_user,
                'location': 'Banani DOHS, Dhaka',
                'property_type': 'house',
                'price': 140000.00,
                'bedrooms': 4,
                'bathrooms': 5,
                'area_sqft': 3600,
                'description': 'Elegantly appointed residential sanctuary with double-height foyer, marble flooring, and private gated courtyard.',
                'amenities': ['Private Courtyard', 'Marble Floors', 'Solar Backup', '2-Car Garage', 'Servant Quarters'],
                'image_url': 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
                ],
                'is_featured': True,
            },
            {
                'title': 'Oceanview Waterfront Manor',
                'owner': agent_user,
                'location': 'Cox\'s Bazar Marine Drive, Chittagong',
                'property_type': 'villa',
                'price': 220000.00,
                'bedrooms': 5,
                'bathrooms': 6,
                'area_sqft': 5200,
                'description': 'Direct sea-facing estate offering unparalleled sunset vistas, teak wood deck, and private beach access path.',
                'amenities': ['Sea View', 'Private Deck', 'Private Beach Access', 'Infinity Pool', '24/7 Armed Security'],
                'image_url': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
                ],
                'is_featured': True,
            },
            {
                'title': 'Greenfield Penthouse Residence',
                'owner': owner_user,
                'location': 'Baridhara Diplomatic Zone, Dhaka',
                'property_type': 'apartment',
                'price': 125000.00,
                'bedrooms': 4,
                'bathrooms': 4,
                'area_sqft': 3100,
                'description': 'Ultra-exclusive diplomatic penthouse with 360-degree skyline views, private elevator key, and bespoke Italian kitchen.',
                'amenities': ['Private Lift', 'Sky Terrace', 'Bespoke Kitchen', 'Concierge Service', 'Swimming Pool'],
                'image_url': 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
                ],
                'is_featured': True,
            },
            {
                'title': 'Prime Residential Plot (5 Katha) in Purbachal New Town',
                'owner': owner_user,
                'location': 'Sector 17, Purbachal New Town, Dhaka',
                'property_type': 'land',
                'price': 18500000.00,
                'bedrooms': 0,
                'bathrooms': 0,
                'area_sqft': 3600,
                'description': 'RAJUK approved 5 Katha residential corner plot on 60-feet wide avenue road. Mutation completed, ready for immediate building construction with electricity and gas corridor.',
                'amenities': ['Corner Plot', 'RAJUK Approved', '60ft Wide Road', 'Ready Mutation', 'Boundary Wall'],
                'image_url': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
                    'https://images.unsplash.com/photo-1524813686514-a57563d77d66?auto=format&fit=crop&w=800&q=80',
                ],
                'is_featured': True,
            },
            {
                'title': 'High-Yield Agricultural Farm Land (10 Bigha)',
                'owner': agent_user,
                'location': 'Sreepur, Gazipur',
                'property_type': 'field',
                'price': 35000000.00,
                'bedrooms': 0,
                'bathrooms': 0,
                'area_sqft': 144000,
                'description': 'Extensive fertile agricultural field suitable for modern agro-farming, dragon fruit orchards, dairy farm, or weekend eco-resort. Deep tube-well water and 3-phase rural power access available.',
                'amenities': ['Deep Tube-Well', 'Fertile Soil', 'Paved Road Access', 'Electrified Fence', 'Caretaker Shed'],
                'image_url': 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
                ],
                'is_featured': False,
            },
            {
                'title': 'South-Facing Family Flat in Bashundhara R/A',
                'owner': owner_user,
                'location': 'Block C, Bashundhara R/A, Dhaka',
                'property_type': 'flat',
                'price': 48000.00,
                'bedrooms': 3,
                'bathrooms': 3,
                'area_sqft': 1650,
                'description': 'Brand-new south-facing 3-bedroom flat with open balcony, modern fittings, lift, 24/7 security guard, and dedicated basement parking. Located near Evercare Hospital and North South University.',
                'amenities': ['South Facing', 'Lift & Generator', 'Basement Parking', 'Intercom', 'CCTV Security'],
                'image_url': 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
                ],
                'is_featured': True,
            },
            {
                'title': 'Commercial Plot in Tejgaon Industrial Area',
                'owner': agent_user,
                'location': 'Tejgaon I/A, Dhaka',
                'property_type': 'land',
                'price': 95000000.00,
                'bedrooms': 0,
                'bathrooms': 0,
                'area_sqft': 7200,
                'description': 'Prime 10 Katha industrial & commercial plot with direct 80ft main road frontage. Heavy vehicular access, ideal for corporate headquarters, logistics depot, or IT park.',
                'amenities': ['Main Road Frontage', 'Heavy Vehicle Access', 'Commercial Zone', 'High Voltage Line'],
                'image_url': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
                ],
                'is_featured': False,
            },
            {
                'title': 'Organic Tea Estate & Eco-Land (25 Acre)',
                'owner': agent_user,
                'location': 'Sreemangal, Moulvibazar, Sylhet',
                'property_type': 'field',
                'price': 65000000.00,
                'bedrooms': 0,
                'bathrooms': 0,
                'area_sqft': 1089000,
                'description': 'Undulating green hillside land with organic tea plantations, pineapple garden, and natural freshwater spring stream. Excellent opportunity for agro-tourism and luxury eco-lodge development.',
                'amenities': ['Tea Plantation', 'Hill View', 'Natural Stream', 'Agro-Tourism Potential'],
                'image_url': 'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1200&q=80',
                'images': [
                    'https://images.unsplash.com/photo-1544984243-ec57ea16fe25?auto=format&fit=crop&w=1200&q=80',
                ],
                'is_featured': True,
            },
        ]

        created_props = []
        for pdata in properties_data:
            prop, created = Property.objects.update_or_create(title=pdata['title'], defaults=pdata)
            created_props.append(prop)

        # 6. Tenant Record
        tenant, _ = Tenant.objects.get_or_create(
            user=tenant_user,
            defaults={
                'full_name': 'Alex Rahman',
                'phone': '+8801633445566',
                'email': 'alex@gmail.com',
            }
        )

        # 7. Lease Record
        today = datetime.date.today()
        lease, _ = Lease.objects.get_or_create(
            property=created_props[0],
            tenant=tenant,
            defaults={
                'start_date': today - datetime.timedelta(days=90),
                'end_date': today + datetime.timedelta(days=275),
                'rent_amount': 65000.00,
                'status': 'active',
            }
        )

        # 8. Payments
        Payment.objects.get_or_create(
            lease=lease,
            payment_date=today - datetime.timedelta(days=60),
            defaults={
                'amount': 65000.00,
                'method': 'bank',
                'status': 'paid',
            }
        )
        Payment.objects.get_or_create(
            lease=lease,
            payment_date=today - datetime.timedelta(days=30),
            defaults={
                'amount': 65000.00,
                'method': 'bank',
                'status': 'paid',
            }
        )

        # 9. Maintenance Request
        MaintenanceRequest.objects.get_or_create(
            property=created_props[0],
            issue='AC cooling coil inspection needed in master bedroom',
            defaults={
                'tenant': tenant,
                'description': 'The master bedroom AC is blowing normal fan air without adequate cooling. Needs technician visit.',
                'status': 'pending',
            }
        )
        MaintenanceRequest.objects.get_or_create(
            property=created_props[0],
            issue='Water pressure booster pump serviced',
            defaults={
                'tenant': tenant,
                'description': 'Bathroom water pressure was low during morning hours; pump was checked and restored.',
                'status': 'resolved',
            }
        )

        self.stdout.write(self.style.SUCCESS('Successfully seeded database with sample properties, users, leases, and maintenance tickets.'))
