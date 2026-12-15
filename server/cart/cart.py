from products.models import Product

class Cart:
    def __init__(self, request):
        self.session = request.session

        cart = self.session.get('session_key')

        if 'session_key' not in request.session:
            cart = self.session['session_key'] = {}

        self.cart = cart


    def add(self, product, quantity):
        product_id = str(product.id)
        product_quantity = int(quantity)
        if product_id in self.cart:
            self.cart[product_id]["quantity"] += product_quantity
        else:
            self.cart[product_id] = {
                "price": str(product.price),
                "quantity": product_quantity,
            }

        self.session.modified = True

    def set_quantity(self, product, quantity):
        product_id = str(product.id)
        if quantity == 0:
            self.cart.pop(product_id, None)
        else:
            self.cart[product_id]["quantity"] = quantity
        self.session.modified = True

    def __len__(self):
        return sum(item["quantity"] for item in self.cart.values())


    def get_products(self):
        products_ids = self.cart.keys()
        products = Product.objects.filter(id__in=products_ids)
        for product in products:
            product.quantity = self.cart[str(product.id)]["quantity"]
        return products
