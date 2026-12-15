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
        product_quantity = int(data.get("quantity"))
        product = get_object_or_404(Product, id=product_id)
        cart.add(product=product, quantity=product_quantity)

        cart_quantity = cart.__len__()

        
        return JsonResponse({"qty": cart_quantity})

    return JsonResponse({"error": "Invalid action."}, status=400)

def cart_summary(request):
    cart = Cart(request)
    products = cart.get_products()
    cart_quantity = cart.__len__()
    return JsonResponse({
        "qty": cart_quantity,
        "products": [{"id": p.id,
                      "name": p.name,
                      "price": str(p.price),
                      "image": p.image.url if p.image else None,
                      "quantity": p.quantity
                      } for p in products
                      ]
    })

def update_cart_item(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request method."}, status=405)

    try:
        data = json.loads(request.body)
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({"error": "Invalid JSON."}, status=400)

    if not isinstance(data, dict):
        return JsonResponse({"error": "Invalid request data."}, status=400)

    product_id = data.get("productId")
    quantity = data.get("quantity")
    if (
        isinstance(product_id, bool) or not isinstance(product_id, int) or product_id <= 0
        or isinstance(quantity, bool) or not isinstance(quantity, int) or quantity < 0
    ):
        return JsonResponse({"error": "Product ID and a non-negative quantity are required."}, status=400)

    product = Product.objects.filter(id=product_id).first()
    if product is None:
        return JsonResponse({"error": "Product not found."}, status=404)

    cart = Cart(request)
    if str(product_id) not in cart.cart:
        return JsonResponse({"error": "Product is not in the cart."}, status=404)

    cart.set_quantity(product, quantity)
    return JsonResponse({"qty": len(cart)})