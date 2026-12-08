from django.contrib import admin
from django.db.models import F
from .models import Category, Product, Order, OrderItem


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "slug"]
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ["name", "category", "price", "unit", "stock", "is_active"]
    list_filter = ["category", "is_active"]
    search_fields = ["name"]


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ["id", "customer_name", "phone", "location", "status", "created_at"]
    list_filter = ["status"]
    inlines = [OrderItemInline]
    actions = ["mark_confirmed", "mark_delivered", "mark_cancelled"]

    @admin.action(description="Mark selected orders as Confirmed")
    def mark_confirmed(self, request, queryset):
        queryset.update(status="confirmed")

    @admin.action(description="Mark selected orders as Delivered")
    def mark_delivered(self, request, queryset):
        queryset.update(status="delivered")

    @admin.action(description="Mark selected orders as Cancelled (returns stock)")
    def mark_cancelled(self, request, queryset):
        for order in queryset.exclude(status="cancelled"):
            for item in order.items.all():
                Product.objects.filter(id=item.product_id).update(
                    stock=F("stock") + item.quantity
                )
            order.status = "cancelled"
            order.save()