from django.test import TestCase

from products.models import Product


class CartItemTests(TestCase):
    def setUp(self):
        self.product = Product.objects.create(
            name="Test product",
            description="",
            category="Test",
            status="active",
            price="10.00",
            inventory=5,
        )

    def add_product(self, quantity=1):
        return self.client.post(
            "/cart/add/",
            data={"productId": self.product.id, "quantity": quantity, "action": "post"},
            content_type="application/json",
        )

    def test_quantity_can_be_increased_or_decreased(self):
        self.add_product(quantity=2)

        response = self.client.post(
            "/cart/update/",
            data={"productId": self.product.id, "quantity": 4},
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["qty"], 4)

        summary = self.client.get("/cart/summary/")
        self.assertEqual(summary.json()["products"][0]["quantity"], 4)

        response = self.client.post(
            "/cart/update/",
            data={"productId": self.product.id, "quantity": 1},
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["qty"], 1)

    def test_zero_quantity_removes_item(self):
        self.add_product()

        response = self.client.post(
            "/cart/update/",
            data={"productId": self.product.id, "quantity": 0},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["qty"], 0)
        self.assertEqual(self.client.get("/cart/summary/").json()["products"], [])

    def test_invalid_quantity_is_rejected(self):
        self.add_product()

        response = self.client.post(
            "/cart/update/",
            data={"productId": self.product.id, "quantity": -1},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
