from django.contrib.auth.models import User
from django.db import transaction
from django.db.models import F
from rest_framework import serializers
from .models import Category, Product, Order, OrderItem


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug"]


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_slug = serializers.CharField(source="category.slug", read_only=True)

    class Meta:
        model = Product
        fields = [
            "id", "name", "description", "price", "unit", "stock", "weight_kg",
            "image", "category", "category_name", "category_slug",
        ]


class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)

    class Meta:
        model = OrderItem
        fields = ["product", "product_name", "quantity", "price"]
        read_only_fields = ["price"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    total = serializers.DecimalField(max_digits=12, decimal_places=2, read_only=True)

    class Meta:
        model = Order
        fields = ["id", "customer_name", "phone", "location", "notes",
                  "status", "items", "total", "created_at"]
        read_only_fields = ["status", "created_at"]

    def validate_items(self, value):
        if not value:
            raise serializers.ValidationError("An order must have at least one item.")
        return value

    def create(self, validated_data):
        items_data = validated_data.pop("items")

        with transaction.atomic():
            # Lock the products so two customers can't buy the last item at once
            product_ids = [item["product"].id for item in items_data]
            products = {
                p.id: p
                for p in Product.objects.select_for_update().filter(id__in=product_ids)
            }

            # Check stock for every item before saving anything
            needed = {}
            for item in items_data:
                pid = item["product"].id
                needed[pid] = needed.get(pid, 0) + item["quantity"]

            for pid, qty in needed.items():
                product = products[pid]
                if qty > product.stock:
                    raise serializers.ValidationError(
                        {"items": [f"Only {product.stock} of {product.name} left in stock."]}
                    )

            order = Order.objects.create(**validated_data)
            for item in items_data:
                product = products[item["product"].id]
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=item["quantity"],
                    price=product.price,  # price comes from the database, not the browser
                )
                Product.objects.filter(id=product.id).update(
                    stock=F("stock") - item["quantity"]
                )

        return order


class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    phone = serializers.CharField(max_length=20)
    password = serializers.CharField(write_only=True, min_length=6)

    def validate_phone(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("This phone number is already registered.")
        return value

    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data["phone"],
            password=validated_data["password"],
            first_name=validated_data["name"],
        )