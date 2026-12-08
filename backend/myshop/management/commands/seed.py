from django.core.management.base import BaseCommand
from myshop.models import Category, Product

DATA = {
    "Seeds": [
        ("Hybrid Maize Seed", "High-yielding maize seed, drought tolerant.", 650, "2kg pack", 100, "maize-seed.jpg"),
        ("Kale (Sukuma Wiki) Seed", "Fast-growing, popular vegetable seed.", 120, "100g pack", 200, "kale-seed.jpg"),
    ],
    "Fertilizers": [
        ("DAP Fertilizer", "Planting fertilizer for strong root growth.", 3800, "50kg bag", 60, "dap-fertilizer.jpg"),
        ("CAN Fertilizer", "Top-dressing fertilizer for crop growth.", 3200, "50kg bag", 60, "can-fertilizer.jpg"),
    ],
    "Pesticides": [
        ("Insecticide Spray", "Controls aphids, caterpillars and other pests.", 850, "1 litre", 80, "insecticide.jpg"),
        ("Fungicide Powder", "Protects crops against blight and mildew.", 450, "500g pack", 70, "fungicide.jpg"),
    ],
    "Animal Feeds": [
        ("Dairy Meal", "Balanced feed for dairy cows.", 2400, "70kg bag", 40, "dairy-meal.jpg"),
        ("Layers Mash", "Complete feed for laying hens.", 2900, "70kg bag", 45, "layers-mash.jpg"),
    ],
    "Veterinary Drugs": [
        ("Dewormer", "Broad-spectrum dewormer for livestock.", 600, "250ml bottle", 50, "dewormer.jpg"),
        ("Tick Control Spray", "Acaricide for tick control on cattle.", 1500, "1 litre", 40, "tick-spray.jpg"),
    ],
    "Farm Tools": [
        ("Hand Hoe (Jembe)", "Durable steel hoe with wooden handle.", 500, "piece", 30, "hoe.jpg"),
        ("Knapsack Sprayer", "16-litre sprayer for pesticides and fertilizers.", 3500, "piece", 15, "sprayer.jpg"),
    ],
        "Irrigation Equipment": [
        ("Drip Irrigation Kit", "Water-saving drip kit for small farms, covers 1/8 acre.", 8500, "1 kit", 20, "drip-kit.jpg"),
        ("Water Pipe (HDPE)", "Durable pipe for water delivery on the farm.", 2200, "50m roll", 25, "water-pipe.jpg"),
    ],
    "Farm Protective Gear": [
        ("Gumboots", "Waterproof boots for farm work.", 1200, "pair", 40, "gumboots.jpg"),
        ("Spraying Overall & Gloves", "Protective set for handling chemicals safely.", 1800, "1 set", 30, "spray-overall.jpg"),
    ],
}


class Command(BaseCommand):
    help = "Load sample categories and products"

    def handle(self, *args, **kwargs):
        from django.utils.text import slugify

        for cat_name, products in DATA.items():
            category, _ = Category.objects.get_or_create(
                name=cat_name, defaults={"slug": slugify(cat_name)}
            )
            for name, desc, price, unit, stock, image in products:
                Product.objects.get_or_create(
                    name=name,
                    defaults={
                        "category": category,
                        "description": desc,
                        "price": price,
                        "unit": unit,
                        "stock": stock,
                        "image": image,
                    },
                )
        self.stdout.write(self.style.SUCCESS("Sample data loaded."))