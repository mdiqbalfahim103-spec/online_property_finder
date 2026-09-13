from rest_framework import serializers

from .models import (
    BlogPost,
    ExecutiveTeamMember,
    Lease,
    MaintenanceRequest,
    Payment,
    Property,
    Tenant,
    UserProfile,
)


class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = UserProfile
        fields = ['username', 'email', 'role', 'phone', 'address']


class PropertySerializer(serializers.ModelSerializer):
    owner_username = serializers.CharField(source='owner.username', read_only=True)

    class Meta:
        model = Property
        fields = [
            'id', 'owner', 'owner_username', 'title', 'location', 'property_type', 'price',
            'bedrooms', 'bathrooms', 'area_sqft', 'description', 'amenities', 'image_url', 'images', 'is_featured',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'owner', 'owner_username', 'created_at', 'updated_at']


class TenantSerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)

    class Meta:
        model = Tenant
        fields = ['id', 'user', 'user_username', 'full_name', 'phone', 'email', 'created_at']
        read_only_fields = ['id', 'user', 'user_username', 'created_at']


class LeaseSerializer(serializers.ModelSerializer):
    property_title = serializers.CharField(source='property.title', read_only=True)
    tenant_name = serializers.CharField(source='tenant.full_name', read_only=True)

    class Meta:
        model = Lease
        fields = ['id', 'property', 'property_title', 'tenant', 'tenant_name', 'start_date', 'end_date', 'rent_amount', 'status']
        read_only_fields = ['id', 'property_title', 'tenant_name']


class PaymentSerializer(serializers.ModelSerializer):
    lease_summary = serializers.CharField(source='lease.__str__', read_only=True)

    class Meta:
        model = Payment
        fields = ['id', 'lease', 'lease_summary', 'amount', 'payment_date', 'method', 'status']
        read_only_fields = ['id', 'lease_summary']


class MaintenanceRequestSerializer(serializers.ModelSerializer):
    property_title = serializers.CharField(source='property.title', read_only=True)
    tenant_name = serializers.CharField(source='tenant.full_name', read_only=True)

    class Meta:
        model = MaintenanceRequest
        fields = ['id', 'property', 'property_title', 'tenant', 'tenant_name', 'issue', 'description', 'status', 'created_at']
        read_only_fields = ['id', 'property_title', 'tenant_name', 'created_at']


class ExecutiveTeamMemberSerializer(serializers.ModelSerializer):
    image_url = serializers.URLField(read_only=True)

    class Meta:
        model = ExecutiveTeamMember
        fields = ['id', 'name', 'role_title', 'bio', 'image', 'image_url', 'display_order', 'created_at']


class BlogPostSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'excerpt', 'content', 'category',
            'author_name', 'read_time', 'image', 'image_url', 'tags', 'published_at'
        ]

    def get_image_url(self, obj):
        if obj.image:
            url = obj.image.url
            request = self.context.get('request')
            return request.build_absolute_uri(url) if request else url
        return obj.image_url
