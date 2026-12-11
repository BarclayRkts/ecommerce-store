from django.test import TestCase
from unittest.mock import patch

from products.models import Product


class AddToCartTests(TestCase):
    @patch("cart.views.Cart")
    def test_add_uses_product_id_from_url(self, cart_class):
        product = Product.objects.create(
            name="Test product",
            description="",
            category="Test",
            status="active",
            price="10.00",
            inventory=5,
        )

        response = self.client.post(
            f"/cart/add/{product.id}/",
            data={"productId": product.id + 1, "quantity": 1},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 200)
        cart_class.return_value.add.assert_called_once_with(product=product)
