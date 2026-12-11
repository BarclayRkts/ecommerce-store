from uuid import uuid4

from django.db import models


def generate_sku():
    return f"SKU-{uuid4().hex.upper()}"


# Create your models here.
class Product(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField()
    category = models.CharField(max_length=255)
    status = models.CharField(max_length=50)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    inventory = models.IntegerField()
    image = models.ImageField(upload_to="products/", blank=True, null=True)
    sku = models.CharField(max_length=36, unique=True, blank=True, default=generate_sku)

    def __str__(self):
        return self.name