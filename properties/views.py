from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.middleware.csrf import get_token
from rest_framework import filters, serializers, status, viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.permissions import AllowAny, IsAdminUser, IsAuthenticated, SAFE_METHODS
from rest_framework.response import Response

from .models import (
    BlogPost,
    ExecutiveTeamMember,
    Lease,
    MaintenanceRequest,
    Payment,
    Property,
    PropertyImage,
    Tenant,
    UserProfile,
)
from .serializers import BlogPostSerializer, ExecutiveTeamMemberSerializer


class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = UserProfile
        fields = ['username', 'email', 'role', 'phone', 'address']


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    role = serializers.ChoiceField(choices=UserProfile.ROLE_CHOICES, required=False)
    phone = serializers.CharField(required=False, allow_blank=True)
    address = serializers.CharField(required=False, allow_blank=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'first_name', 'last_name', 'role', 'phone', 'address']

    def create(self, validated_data):
        role = validated_data.pop('role', 'buyer')
        phone = validated_data.pop('phone', '')
        address = validated_data.pop('address', '')
        password = validated_data.pop('password')
        user = User.objects.create_user(password=password, **validated_data)
        profile = user.profile
        profile.role = role
        if phone:
            profile.phone = phone
        if address:
            profile.address = address
        profile.save()
        return user


class PropertySerializer(serializers.ModelSerializer):
    owner_username = serializers.CharField(source='owner.username', read_only=True)
    image_url = serializers.SerializerMethodField()
    images = serializers.SerializerMethodField()
    gallery_images = serializers.ListField(
        child=serializers.ImageField(), write_only=True, required=False,
    )

    class Meta:
        model = Property
        fields = [
            'id', 'owner', 'owner_username', 'title', 'location', 'property_type', 'price',
            'bedrooms', 'bathrooms', 'area_sqft', 'description', 'amenities', 'image', 'image_url',
            'images', 'gallery_images', 'is_featured',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'owner', 'owner_username', 'created_at', 'updated_at']

    def _absolute_image_url(self, url):
        request = self.context.get('request')
        return request.build_absolute_uri(url) if request else url

    def get_image_url(self, obj):
        if obj.image:
            return self._absolute_image_url(obj.image.url)
        return obj.image_url

    def get_images(self, obj):
        cover_image = self.get_image_url(obj)
        uploaded_images = [
            self._absolute_image_url(item.image.url)
            for item in obj.uploaded_images.all()
        ]
        legacy_images = obj.images or []
        return list(dict.fromkeys(filter(None, [cover_image, *uploaded_images, *legacy_images])))

    def create(self, validated_data):
        gallery_images = validated_data.pop('gallery_images', [])
        property_obj = super().create(validated_data)
        PropertyImage.objects.bulk_create([
            PropertyImage(property=property_obj, image=image, display_order=index)
            for index, image in enumerate(gallery_images)
        ])
        return property_obj

    def update(self, instance, validated_data):
        gallery_images = validated_data.pop('gallery_images', [])
        property_obj = super().update(instance, validated_data)
        next_order = property_obj.uploaded_images.count()
        PropertyImage.objects.bulk_create([
            PropertyImage(property=property_obj, image=image, display_order=next_order + index)
            for index, image in enumerate(gallery_images)
        ])
        return property_obj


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


@api_view(['GET'])
@permission_classes([AllowAny])
def csrf_token_view(request):
    return Response({'csrfToken': get_token(request)})


@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        login(request, user)
        return Response({
            'message': 'Registration successful',
            'username': user.username,
            'role': user.profile.role,
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    username = request.data.get('username')
    password = request.data.get('password')
    if not username or not password:
        return Response({'detail': 'Username and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

    user = authenticate(request, username=username, password=password)
    if user is None:
        return Response({'detail': 'Invalid username or password.'}, status=status.HTTP_401_UNAUTHORIZED)

    login(request, user)
    return Response({
        'message': 'Login successful',
        'username': user.username,
        'role': user.profile.role,
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def logout_view(request):
    logout(request)
    return Response({'message': 'Logged out successfully.'})



@api_view(['GET', 'PUT'])
@permission_classes([IsAuthenticated])
def profile_view(request):
    profile = request.user.profile
    if request.method == 'GET':
        serializer = UserProfileSerializer(profile)
        return Response(serializer.data)

    data = request.data.copy()
    profile.role = data.get('role', profile.role)
    profile.phone = data.get('phone', profile.phone)
    profile.address = data.get('address', profile.address)
    profile.save()

    if 'email' in data:
        request.user.email = data['email']
        request.user.save()

    serializer = UserProfileSerializer(profile)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([AllowAny])
def property_list(request):
    queryset = Property.objects.all().order_by('-created_at')

    location = request.query_params.get('location')
    property_type = request.query_params.get('property_type')
    min_price = request.query_params.get('min_price')
    max_price = request.query_params.get('max_price')

    if location:
        queryset = queryset.filter(location__icontains=location)
    if property_type:
        queryset = queryset.filter(property_type__iexact=property_type)
    if min_price:
        queryset = queryset.filter(price__gte=min_price)
    if max_price:
        queryset = queryset.filter(price__lte=max_price)

    serializer = PropertySerializer(queryset, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([AllowAny])
def property_detail(request, pk):
    try:
        property_obj = Property.objects.get(pk=pk)
    except Property.DoesNotExist:
        return Response({'detail': 'Property not found.'}, status=status.HTTP_404_NOT_FOUND)

    serializer = PropertySerializer(property_obj)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def property_create(request):
    if request.user.profile.role not in {'owner', 'agent', 'admin'}:
        return Response({'detail': 'Only owners, agents, and admins can create properties.'}, status=status.HTTP_403_FORBIDDEN)

    serializer = PropertySerializer(data=request.data)
    if serializer.is_valid():
        property_obj = serializer.save(owner=request.user)
        return Response(PropertySerializer(property_obj).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def property_update(request, pk):
    try:
        property_obj = Property.objects.get(pk=pk)
    except Property.DoesNotExist:
        return Response({'detail': 'Property not found.'}, status=status.HTTP_404_NOT_FOUND)

    if request.user != property_obj.owner and request.user.profile.role != 'admin':
        return Response({'detail': 'You are not allowed to update this property.'}, status=status.HTTP_403_FORBIDDEN)

    serializer = PropertySerializer(property_obj, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def property_delete(request, pk):
    try:
        property_obj = Property.objects.get(pk=pk)
    except Property.DoesNotExist:
        return Response({'detail': 'Property not found.'}, status=status.HTTP_404_NOT_FOUND)

    if request.user != property_obj.owner and request.user.profile.role != 'admin':
        return Response({'detail': 'You are not allowed to delete this property.'}, status=status.HTTP_403_FORBIDDEN)

    property_obj.delete()
    return Response({'detail': 'Property deleted successfully.'}, status=status.HTTP_200_OK)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def tenant_list(request):
    if request.method == 'GET':
        queryset = Tenant.objects.all().order_by('-created_at')
        serializer = TenantSerializer(queryset, many=True)
        return Response(serializer.data)

    if request.user.profile.role not in {'owner', 'agent', 'admin'}:
        return Response({'detail': 'Only owners, agents, and admins can manage tenants.'}, status=status.HTTP_403_FORBIDDEN)

    serializer = TenantSerializer(data=request.data)
    if serializer.is_valid():
        tenant = serializer.save(user=request.user if request.data.get('user') else None)
        return Response(TenantSerializer(tenant).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def tenant_detail(request, pk):
    try:
        tenant = Tenant.objects.get(pk=pk)
    except Tenant.DoesNotExist:
        return Response({'detail': 'Tenant not found.'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        return Response(TenantSerializer(tenant).data)

    if request.user.profile.role not in {'owner', 'agent', 'admin'}:
        return Response({'detail': 'Only owners, agents, and admins can manage tenants.'}, status=status.HTTP_403_FORBIDDEN)

    if request.method == 'PUT':
        serializer = TenantSerializer(tenant, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    tenant.delete()
    return Response({'detail': 'Tenant deleted successfully.'}, status=status.HTTP_200_OK)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def lease_list(request):
    if request.method == 'GET':
        queryset = Lease.objects.all().order_by('-id')
        serializer = LeaseSerializer(queryset, many=True)
        return Response(serializer.data)

    data = request.data.copy()
    # If tenant ID is not provided or user is applying directly
    if not data.get('tenant'):
        tenant, _ = Tenant.objects.get_or_create(
            user=request.user,
            defaults={
                'full_name': request.user.get_full_name() or request.user.username,
                'email': request.user.email,
                'phone': getattr(request.user.profile, 'phone', ''),
            }
        )
        data['tenant'] = tenant.id

    serializer = LeaseSerializer(data=data)
    if serializer.is_valid():
        lease = serializer.save()
        return Response(LeaseSerializer(lease).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def lease_detail(request, pk):
    try:
        lease = Lease.objects.get(pk=pk)
    except Lease.DoesNotExist:
        return Response({'detail': 'Lease not found.'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        return Response(LeaseSerializer(lease).data)

    if request.user.profile.role not in {'owner', 'agent', 'admin'}:
        return Response({'detail': 'Only owners, agents, and admins can manage leases.'}, status=status.HTTP_403_FORBIDDEN)

    if request.method == 'PUT':
        serializer = LeaseSerializer(lease, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    lease.delete()
    return Response({'detail': 'Lease deleted successfully.'}, status=status.HTTP_200_OK)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def payment_list(request):
    if request.method == 'GET':
        queryset = Payment.objects.all().order_by('-payment_date')
        serializer = PaymentSerializer(queryset, many=True)
        return Response(serializer.data)

    if request.user.profile.role not in {'owner', 'agent', 'admin'}:
        return Response({'detail': 'Only owners, agents, and admins can manage payments.'}, status=status.HTTP_403_FORBIDDEN)

    serializer = PaymentSerializer(data=request.data)
    if serializer.is_valid():
        payment = serializer.save()
        return Response(PaymentSerializer(payment).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def payment_detail(request, pk):
    try:
        payment = Payment.objects.get(pk=pk)
    except Payment.DoesNotExist:
        return Response({'detail': 'Payment not found.'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        return Response(PaymentSerializer(payment).data)

    if request.user.profile.role not in {'owner', 'agent', 'admin'}:
        return Response({'detail': 'Only owners, agents, and admins can manage payments.'}, status=status.HTTP_403_FORBIDDEN)

    if request.method == 'PUT':
        serializer = PaymentSerializer(payment, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    payment.delete()
    return Response({'detail': 'Payment deleted successfully.'}, status=status.HTTP_200_OK)


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def maintenance_list(request):
    if request.method == 'GET':
        queryset = MaintenanceRequest.objects.all().order_by('-created_at')
        serializer = MaintenanceRequestSerializer(queryset, many=True)
        return Response(serializer.data)

    if request.user.profile.role not in {'owner', 'agent', 'admin', 'buyer'}:
        return Response({'detail': 'This role is not allowed to submit maintenance requests.'}, status=status.HTTP_403_FORBIDDEN)

    serializer = MaintenanceRequestSerializer(data=request.data)
    if serializer.is_valid():
        request_obj = serializer.save()
        return Response(MaintenanceRequestSerializer(request_obj).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def maintenance_detail(request, pk):
    try:
        request_obj = MaintenanceRequest.objects.get(pk=pk)
    except MaintenanceRequest.DoesNotExist:
        return Response({'detail': 'Maintenance request not found.'}, status=status.HTTP_404_NOT_FOUND)

    if request.method == 'GET':
        return Response(MaintenanceRequestSerializer(request_obj).data)

    is_admin_staff = request.user.profile.role in {'owner', 'agent', 'admin'}
    is_tenant_owner = bool(request_obj.tenant and request_obj.tenant.user_id == request.user.id)

    if not (is_admin_staff or is_tenant_owner):
        return Response({'detail': 'You do not have permission to update this maintenance request.'}, status=status.HTTP_403_FORBIDDEN)

    if request.method == 'PUT':
        serializer = MaintenanceRequestSerializer(request_obj, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    request_obj.delete()
    return Response({'detail': 'Maintenance request deleted successfully.'}, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_summary(request):
    if request.user.profile.role not in {'owner', 'agent', 'admin'}:
        return Response({'detail': 'Only owners, agents, and admins can access dashboard data.'}, status=status.HTTP_403_FORBIDDEN)

    total_properties = Property.objects.count()
    total_tenants = Tenant.objects.count()
    total_leases = Lease.objects.count()
    active_leases = Lease.objects.filter(status='active').count()
    total_payments = Payment.objects.count()
    pending_maintenance = MaintenanceRequest.objects.filter(status='pending').count()
    total_rent_collected = sum(
        lease.rent_amount for lease in Lease.objects.all()
    )

    recent_properties = PropertySerializer(Property.objects.order_by('-created_at')[:5], many=True).data
    recent_maintenance = MaintenanceRequestSerializer(MaintenanceRequest.objects.order_by('-created_at')[:5], many=True).data

    return Response({
        'summary': {
            'total_properties': total_properties,
            'total_tenants': total_tenants,
            'total_leases': total_leases,
            'active_leases': active_leases,
            'total_payments': total_payments,
            'pending_maintenance': pending_maintenance,
            'total_rent_collected': str(total_rent_collected),
        },
        'recent_properties': recent_properties,
        'recent_maintenance': recent_maintenance,
    })


BLOG_POSTS = [
    {
        'id': 1,
        'title': 'The Urban Renaissance: How 2026 Architectural Shifts Are Reshaping Luxury Living',
        'excerpt': 'Explore how sustainable biomaterials, smart climate control grids, and integrated community wellness zones are setting the new benchmark for modern metropolitan luxury residences.',
        'content': '''Urban architecture has entered a profound evolutionary phase. No longer defined solely by monolithic steel and reflective curtain glass, luxury residential development is actively recalibrating around biophilic harmony, energetic autonomy, and human-first spatial ergonomics.

### The Rise of Engineered Biomaterials

Across prime metropolitan corridors, leading architects are swapping carbon-intensive structural concrete for cross-laminated timber (CLT), volcanic basalt rebar, and carbon-negative hemp-lime envelopes. These advanced materials provide exceptional seismic ductility while offering passive thermal dampening that drastically lowers building HVAC load.

> "True modern luxury in 2026 is measured not merely by ceiling height or marble finishes, but by the pristine purity of indoor air, acoustic stillness, and the seamless integration of natural greenery into daily urban routine."

### Autonomous Micro-Grids and Kinetic Shading

New high-rise residences incorporate kinetic photovoltaic louvers that track the sun's trajectory throughout the day. These automated architectural skins reduce incident solar gain by up to 68% during peak solar midday, whilst generating localized power stored directly in decentralized solid-state building batteries.

### Key Takeaways for Discerning Buyers & Investors:
- **Resilience Valuation:** Properties engineered with passive heating and localized solar capture trade at a 14-18% premium over non-efficient units.
- **Biophilic Well-being:** Integrated vertical gardens and circadian-aligned smart illumination have emerged as non-negotiable buyer requirements.
- **Long-term Value Preservation:** Green-certified architectural estates consistently outperform broader regional price indices during monetary tightening cycles.''',
        'category': 'Market Trends',
        'date': 'October 8, 2026',
        'read_time': '6 min read',
        'author': 'Alexander Wright',
        'author_role': 'Chief Executive Officer & Founder',
        'author_bio': 'Former senior real estate director with 16+ years pioneering urban living developments in New York and London.',
        'author_image': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        'image': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        'tags': ['Architecture', 'Urban Living', 'Sustainability'],
    },
    {
        'id': 2,
        'title': 'Maximizing Rental Yields in Emerging Metropolitan Corridors',
        'excerpt': 'Comprehensive quantitative analysis on rental yield dynamics, tenant retention factors, and high-growth transit-oriented developments.',
        'content': '''Navigating secondary and tertiary submarkets requires balancing yield capitalization against tenant liquidity. As central business districts saturate, outer transit-oriented rings are capturing exponential demand from hybrid professionals seeking expansive living spaces without forfeiting rapid arterial transit access.

### Identifying High-Velocity Arteries

The strongest yield performances in 2026 emerge along multi-modal commuter lines where municipal transit improvements have reduced travel times to core business hubs under 35 minutes. These corridors display up to 8.4% net capitalization rates compared to 3.8% in legacy downtown cores.

### Tenant Retention Dynamics

Frequent turnover remains the primary destroyer of aggregate portfolio yield. By equipping residential units with turnkey acoustic isolation, ultrafast fiber optic junctions, and energy-efficient appliances, landlords achieve lease renewal probabilities above 82%.

### Strategic Investor Takeaways:
- **Focus on Mobility Corridors:** Prioritize developments situated within a 7-minute walk of regional high-speed transit.
- **Smart Lease Structuring:** Pair multi-year digital lease locks with tiered inflation caps to minimize vacancy voids.
- **Proactive Maintenance:** Timely service responses safeguard asset conditions and ensure high tenant goodwill.''',
        'category': 'Smart Investing',
        'date': 'October 4, 2026',
        'read_time': '5 min read',
        'author': 'Marcus Sterling',
        'author_role': 'Head of Architecture & Design',
        'author_bio': 'Award-winning architectural designer championing biophilic spaces, luxury minimalism, and energy-neutral residences.',
        'author_image': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        'image': 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=700&q=80',
        'tags': ['Investing', 'ROI', 'Leasing'],
    },
    {
        'id': 3,
        'title': 'Biophilic Interior Design: Bringing Nature Into High-Rise Condos',
        'excerpt': 'How living walls, natural sunlight channeling, and organic stone textures transform high-density city living into serene private sanctuaries.',
        'content': '''Urban density often isolates occupants from sensory contact with the natural world. Biophilic architectural philosophy counters this psychological strain by weaving living flora, organic tactility, and sunlight geometry into high-rise condo footprints.

### The Living Wall Revolution

Contemporary vertical green walls utilize recirculating hydroponic misting systems integrated into the residence plumbing framework. Plant selections like *Nephrolepis exaltata* and *Epipremnum aureum* actively scrub volatile organic compounds (VOCs) while stabilizing interior humidity.

### Natural Light Channelling

Strategically angled clerestory mirrors and full-height low-iron acoustic glazing maximize natural daylight penetration into central living chambers, syncing occupant circadian rhythms without thermal glare.

### Architectural Takeaways:
- **Material Authenticity:** Unpolished travertine, fluted oak, and tactile linen create calming acoustic insulation.
- **Microclimate Harmony:** Indoor cascading foliage elevates air quality and reduces psychological fatigue.
- **Smart Lighting Integration:** Pair natural daylight pathways with 2700K warm twilight lighting for soothing evenings.''',
        'category': 'Architecture & Design',
        'date': 'September 28, 2026',
        'read_time': '4 min read',
        'author': 'Elena Rostova',
        'author_role': 'Chief Operations & Leasing Officer',
        'author_bio': 'Oversees asset governance and our digital tenant-experience platform with deep legal and leasing expertise.',
        'author_image': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
        'image': 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80',
        'tags': ['Interior', 'Biophilic', 'Wellness'],
    },
    {
        'id': 4,
        'title': 'Digital Leases & Escrow Protection: The Future of Tenant Security',
        'excerpt': 'Understanding smart contract verification, instantaneous deposit safeguards, and friction-free renewal protocols.',
        'content': '''Traditional leasing remains fraught with paperwork friction, insecure security deposit management, and disputes over move-out conditions. Next-generation property platforms are transforming tenancy via automated digital leases and cryptographic escrow protection.

### Trustless Security Deposit Escrow

Instead of commingling security deposits in unregulated personal bank accounts, modern platforms lock tenancy collateral in neutral, regulated digital escrow. Funds are automatically reimbursed upon mutual digital inspection sign-off, eliminating months of arbitrary deduction disputes.

### Instantaneous Identity & Document Verification

Prospective tenants no longer submit paper bank statements or pay stubs. Direct banking integration and verified identity protocols ensure sub-minute approvals without exposing sensitive financial credentials.

### Key Benefits:
- **Dispute-Free Move-Outs:** Cryptographically timestamped move-in inspection photos protect both tenants and landlords.
- **Instant Lease Renewals:** One-tap renewals streamline continuous occupancy without repetitive paperwork.
- **Transparent Ledger:** Complete payment auditing ensures effortless financial reconciliation.''',
        'category': 'Tenant Guide',
        'date': 'September 22, 2026',
        'read_time': '7 min read',
        'author': 'David Chen',
        'author_role': 'VP of Technology & Product',
        'author_bio': 'Pioneered AI-driven valuation systems and frictionless lease contracts for over 150,000 real estate transactions.',
        'author_image': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        'image': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=700&q=80',
        'tags': ['Legal', 'Security', 'Fintech'],
    },
    {
        'id': 5,
        'title': 'The Rise of Acoustic Isolation in Luxury Home Workspaces',
        'excerpt': 'As hybrid work solidifies, ultra-quiet studio chambers and acoustic glass walls are dominating high-end architectural demands.',
        'content': '''The executive home office is no longer a converted spare bedroom. In 2026 luxury homes, acoustic isolation chambers with STC ratings exceeding 60 are considered essential infrastructure for global business leaders and creative visionaries.

### Multi-Layer Acoustic Wall Assemblies

Constructed using double-stud walls decoupled with resilient acoustic clips, mineral wool insulation, and damped drywall layers, these workspaces eliminate exterior street noise and household commotion.

### Precision Audio Integration

Integrated ceiling micro-perforated wood diffusers and hidden bass traps deliver broadcast-grade acoustics for international video conferences, board meetings, and private recording sessions.''',
        'category': 'Home Renovation',
        'date': 'September 15, 2026',
        'read_time': '5 min read',
        'author': 'Marcus Sterling',
        'author_role': 'Head of Architecture & Design',
        'author_bio': 'Award-winning architectural designer championing biophilic spaces, luxury minimalism, and energy-neutral residences.',
        'author_image': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        'image': 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=80',
        'tags': ['Home Office', 'Acoustics', 'Design'],
    },
    {
        'id': 6,
        'title': 'Navigating Interest Rate Fluctuations When Buying Your First Estate',
        'excerpt': 'Practical strategies for securing competitive mortgages, timing asset acquisition, and structuring rate buy-downs with developers.',
        'content': '''Macroeconomic monetary shifts present both headwinds and strategic buying windows for high-net-worth acquisitions. Understanding how rate changes compress developer pricing power enables savvy buyers to negotiate advantageous entry terms.

### Developer Buydowns vs Cash Discounts

In volatile interest environments, negotiating permanent interest rate buydowns often yields superior 10-year cash-flow advantages compared to a lump-sum purchase discount of equivalent nominal dollar value.

### Fixed-Term Refinance Clauses

Incorporate flexible refinancing windows and early repayment terms to secure low-rate refinancing as broader central bank cycles soften.''',
        'category': 'Smart Investing',
        'date': 'September 10, 2026',
        'read_time': '8 min read',
        'author': 'Alexander Wright',
        'author_role': 'Chief Executive Officer & Founder',
        'author_bio': 'Former senior real estate director with 16+ years pioneering urban living developments in New York and London.',
        'author_image': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        'image': 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80',
        'tags': ['Mortgage', 'Finance', 'Strategy'],
    },
    {
        'id': 7,
        'title': 'Sustainable HVAC & Passive Cooling: Cutting Building Carbon Footprints',
        'excerpt': 'How modern architects utilize geothermal heat pumps and automated solar louvers to slash building energy usage by over 45%.',
        'content': '''Cooling high-end residences in warming climates without incurring massive electrical overhead is one of modern building science\'s triumphant achievements. Geothermal loops combined with passive solar shading transform residential energy profiles.

### Ground-Source Heat Exchange

By exchanging thermal energy with sub-surface earth maintained at a constant 12-14°C year-round, geothermal systems deliver seasonal COP ratings above 4.5, outperforming conventional rooftop condenser units by more than 300% in efficiency.''',
        'category': 'Architecture & Design',
        'date': 'September 02, 2026',
        'read_time': '6 min read',
        'author': 'Elena Rostova',
        'author_role': 'Chief Operations & Leasing Officer',
        'author_bio': 'Oversees asset governance and our digital tenant-experience platform with deep legal and leasing expertise.',
        'author_image': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
        'image': 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80',
        'tags': ['Green Living', 'HVAC', 'Efficiency'],
    },
]

EXECUTIVE_TEAM = [
    {
        'id': 1,
        'name': 'Alexander Wright',
        'role': 'Chief Executive Officer & Founder',
        'bio': 'Former senior real estate director with 16+ years pioneering urban living developments in New York and London.',
        'image': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    },
    {
        'id': 2,
        'name': 'Marcus Sterling',
        'role': 'Head of Architecture & Design',
        'bio': 'Award-winning architectural designer championing biophilic spaces, luxury minimalism, and energy-neutral residences.',
        'image': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    },
    {
        'id': 3,
        'name': 'Elena Rostova',
        'role': 'Chief Operations & Leasing Officer',
        'bio': 'Oversees asset governance and our digital tenant-experience platform with deep legal and leasing expertise.',
        'image': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    },
    {
        'id': 4,
        'name': 'David Chen',
        'role': 'VP of Technology & Product',
        'bio': 'Pioneered AI-driven valuation systems and frictionless lease contracts for over 150,000 real estate transactions.',
        'image': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    },
]


@api_view(['GET'])
@permission_classes([AllowAny])
def blog_list(request):
    category = request.GET.get('category')
    search = request.GET.get('search')
    data = BLOG_POSTS
    if category and category != 'All':
        data = [b for b in data if b['category'].lower() == category.lower()]
    if search:
        s = search.lower()
        data = [
            b for b in data
            if s in b['title'].lower()
            or s in b['excerpt'].lower()
            or any(s in tag.lower() for tag in b['tags'])
        ]
    return Response(data)


@api_view(['GET'])
@permission_classes([AllowAny])
def blog_detail(request, pk):
    for b in BLOG_POSTS:
        if b['id'] == pk:
            return Response(b)
    return Response({'detail': 'Blog article not found.'}, status=status.HTTP_404_NOT_FOUND)


@api_view(['GET'])
@permission_classes([AllowAny])
def team_list(request):
    return Response(EXECUTIVE_TEAM)


class ExecutiveTeamMemberViewSet(viewsets.ModelViewSet):
    queryset = ExecutiveTeamMember.objects.all().order_by('display_order', 'id')
    serializer_class = ExecutiveTeamMemberSerializer

    def get_permissions(self):
        permission_class = AllowAny if self.request.method in SAFE_METHODS else IsAdminUser
        return [permission_class()]


class BlogPostViewSet(viewsets.ModelViewSet):
    queryset = BlogPost.objects.all().order_by('-published_at')
    serializer_class = BlogPostSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'excerpt', 'content', 'author_name']

    def get_permissions(self):
        permission_class = AllowAny if self.request.method in SAFE_METHODS else IsAdminUser
        return [permission_class()]

    def get_queryset(self):
        qs = super().get_queryset()
        category = self.request.query_params.get('category')
        if category and category != 'All':
            qs = qs.filter(category__iexact=category)
        return qs
