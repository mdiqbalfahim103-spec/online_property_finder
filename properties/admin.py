from django.contrib import admin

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

admin.site.register(UserProfile)


class PropertyImageInline(admin.TabularInline):
    model = PropertyImage
    extra = 1


@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display = ('title', 'location', 'property_type', 'price')
    fields = (
        'owner', 'title', 'location', 'property_type', 'price', 'bedrooms', 'bathrooms',
        'area_sqft', 'description', 'amenities', 'image', 'is_featured',
    )
    inlines = [PropertyImageInline]


admin.site.register(Tenant)
admin.site.register(Lease)
admin.site.register(Payment)
admin.site.register(MaintenanceRequest)
@admin.register(ExecutiveTeamMember)
class ExecutiveTeamMemberAdmin(admin.ModelAdmin):
    list_display = ('name', 'role_title', 'display_order')
    fields = ('name', 'role_title', 'bio', 'image', 'display_order')


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'author_name', 'published_at')
    fields = (
        'title', 'slug', 'excerpt', 'content', 'category', 'author_name',
        'read_time', 'image', 'tags',
    )
