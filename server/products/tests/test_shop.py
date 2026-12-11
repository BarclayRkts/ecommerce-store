from django.urls import reverse
from rest_framework.test import APITestCase

from ..models import Product


class ShopProductTests(APITestCase):
    def setUp(self):
        for name, category, price, inventory, status in [
            ("Blue Mug", "mugs", "25.00", 3, "active"),
            ("Red Mug", "Mugs", "15.00", 0, "active"),
            ("Desk Lamp", "desk-accessories", "75.00", 2, "active"),
            ("Secret Mug", "Mugs", "10.00", 1, "draft"),
        ]:
            Product.objects.create(
                name=name,
                description="Test product",
                category=category,
                status=status,
                price=price,
                inventory=inventory,
            )
        self.url = reverse("public_product_list")

    def test_only_active_products_are_returned_and_paginated(self):
        response = self.client.get(self.url, {"page_size": 2})

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["count"], 3)
        self.assertEqual(len(response.data["results"]), 2)
        self.assertIsNotNone(response.data["next"])
        second = self.client.get(self.url, {"page_size": 2, "page": 2})
        self.assertEqual([product["name"] for product in second.data["results"]], ["Desk Lamp"])

    def test_search_and_multiple_categories_are_combined(self):
        response = self.client.get(self.url, {
            "search": "MUG",
            "category": ["Mugs", "Desk Accessories"],
            "page_size": "all",
        })

        self.assertEqual(response.data["count"], 2)
        self.assertEqual([product["name"] for product in response.data["results"]], ["Blue Mug", "Red Mug"])

        slug = self.client.get(self.url, {"category": "Desk Accessories"})
        self.assertEqual([product["name"] for product in slug.data["results"]], ["Desk Lamp"])

    def test_price_stock_and_sort(self):
        response = self.client.get(self.url, {
            "in_stock": "true",
            "sort": "price-high",
        })

        self.assertEqual([product["name"] for product in response.data["results"]], ["Desk Lamp", "Blue Mug"])
        price_range = self.client.get(self.url, {"min_price": "20", "max_price": "30"})
        self.assertEqual([product["name"] for product in price_range.data["results"]], ["Blue Mug"])
        ascending = self.client.get(self.url, {"sort": "price-low"})
        self.assertEqual([product["name"] for product in ascending.data["results"]], ["Red Mug", "Blue Mug", "Desk Lamp"])
        by_name = self.client.get(self.url, {"sort": "name"})
        self.assertEqual([product["name"] for product in by_name.data["results"]], ["Blue Mug", "Desk Lamp", "Red Mug"])

    def test_invalid_filters_return_errors(self):
        for params in [
            {"min_price": "not-a-number"},
            {"min_price": "40", "max_price": "20"},
            {"in_stock": "maybe"},
            {"sort": "unknown"},
        ]:
            with self.subTest(params=params):
                self.assertEqual(self.client.get(self.url, params).status_code, 400)

    def test_public_detail_returns_active_product(self):
        product = Product.objects.get(name="Blue Mug")
        response = self.client.get(reverse("public_product_detail", args=[product.id]))

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["id"], product.id)
        self.assertEqual(response.data["name"], "Blue Mug")
        self.assertEqual(response.data["description"], "Test product")
        self.assertEqual(response.data["price"], "25.00")
        self.assertEqual(response.data["inventory"], 3)

    def test_public_detail_hides_drafts_and_missing_products(self):
        draft = Product.objects.get(name="Secret Mug")
        self.assertEqual(self.client.get(reverse("public_product_detail", args=[draft.id])).status_code, 404)
        self.assertEqual(self.client.get(reverse("public_product_detail", args=[999999])).status_code, 404)
