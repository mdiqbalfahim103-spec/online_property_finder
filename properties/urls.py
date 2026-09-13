from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    BlogPostViewSet,
    ExecutiveTeamMemberViewSet,
    csrf_token_view,
    dashboard_summary,
    lease_detail,
    lease_list,
    login_view,
    logout_view,
    maintenance_detail,
    maintenance_list,
    payment_detail,
    payment_list,
    profile_view,
    property_create,
    property_delete,
    property_detail,
    property_list,
    property_update,
    register_view,
    tenant_detail,
    tenant_list,
)

router = DefaultRouter()
router.register(r'team', ExecutiveTeamMemberViewSet, basename='team')
router.register(r'blogs', BlogPostViewSet, basename='blogs')

urlpatterns = [
    path('csrf/', csrf_token_view, name='csrf-token'),
    path('register/', register_view, name='register'),
    path('login/', login_view, name='login'),
    path('logout/', logout_view, name='logout'),
    path('profile/', profile_view, name='profile'),

    path('properties/', property_list, name='property-list'),
    path('properties/create/', property_create, name='property-create'),
    path('properties/<int:pk>/', property_detail, name='property-detail'),
    path('properties/<int:pk>/update/', property_update, name='property-update'),
    path('properties/<int:pk>/delete/', property_delete, name='property-delete'),
    path('tenants/', tenant_list, name='tenant-list'),
    path('tenants/<int:pk>/', tenant_detail, name='tenant-detail'),
    path('leases/', lease_list, name='lease-list'),
    path('leases/<int:pk>/', lease_detail, name='lease-detail'),
    path('payments/', payment_list, name='payment-list'),
    path('payments/<int:pk>/', payment_detail, name='payment-detail'),
    path('maintenance/', maintenance_list, name='maintenance-list'),
    path('maintenance/<int:pk>/', maintenance_detail, name='maintenance-detail'),
    path('dashboard/', dashboard_summary, name='dashboard-summary'),
    path('reports/', dashboard_summary, name='reports-summary'),

    path('', include(router.urls)),
]
