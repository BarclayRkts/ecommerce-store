import json
from django.http import JsonResponse
from django.shortcuts import render, get_object_or_404
from .cart import Cart
from products.models import Product

# Create your views here.

def add_to_cart(request):
    cart = Cart(request)
    data = json.loads(request.body)

    if data.get("action") == "post":
        product_id = int(data.get("productId"))
        product = get_object_or_404(Product, id=product_id)
        cart.add(product=product)

        cart_quantity = cart.__len__()

        
        return JsonResponse({"qty": cart_quantity})

    return JsonResponse({"error": "Invalid action."}, status=400)