from django.urls import reverse
from rest_framework.test import APITestCase

from ..models import Product


class ProductPaginationTests(APITestCase):
    def setUp(self):
        for number in range(12):
            Product.objects.create(
                name=f"Product {number}",
                description="Test product",
                category="Mugs",
                status="active",
                price="12.00",
                inventory=1,
            )

    def test_default_and_last_page(self):
        first = self.client.get(reverse("product_list"))
        last = self.client.get(reverse("product_list"), {"page": 3})

        self.assertEqual(first.status_code, 200)
        self.assertEqual(first.data["count"], 12)
        self.assertEqual(len(first.data["results"]), 5)
        self.assertIsNone(first.data["previous"])
        self.assertIsNotNone(first.data["next"])
        self.assertEqual(len(last.data["results"]), 2)
        self.assertIsNone(last.data["next"])
        self.assertNotEqual(first.data["results"][0]["id"], last.data["results"][0]["id"])

    def test_requested_sizes_and_invalid_size(self):
        url = reverse("product_list")
        self.assertEqual(len(self.client.get(url, {"page_size": 10}).data["results"]), 10)
        self.assertEqual(len(self.client.get(url, {"page_size": "all"}).data["results"]), 12)
        self.assertEqual(self.client.get(url, {"page_size": 0}).status_code, 400)
        self.assertEqual(self.client.get(url, {"page_size": 51}).status_code, 400)

    def test_empty_list_and_product_detail(self):
        product = Product.objects.last()
        detail = self.client.get(reverse("product_detail", args=[product.id]))
        self.assertEqual(detail.status_code, 200)
        self.assertEqual(detail.data["id"], product.id)
        Product.objects.all().delete()
        empty = self.client.get(reverse("product_list"))
        self.assertEqual(empty.data["count"], 0)
        self.assertEqual(empty.data["results"], [])
        self.assertEqual(self.client.get(reverse("product_detail", args=[product.id])).status_code, 404)
