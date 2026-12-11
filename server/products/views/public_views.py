import re

from django.db.models import Q
from django.db.models.functions import Lower
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response
from ..models import Product
from ..helpers.pagination import ProductPagination
from ..helpers.serializers import ProductSerializer, ShopFilterSerializer


@api_view(['GET'])
def product_list(request):
    filters = ShopFilterSerializer(data=request.query_params)
    filters.is_valid(raise_exception=True)
    options = filters.validated_data

    products = Product.objects.filter(status="active")
    if options.get("search"):
        products = products.filter(name__icontains=options["search"])
    if options.get("category"):
        categories = Q()
        for category in options["category"]:
            words = re.split(r"[-_ ]+", category.strip())
            pattern = r"^\s*" + r"[ _-]+".join(re.escape(word) for word in words) + r"\s*$"
            categories |= Q(category__iregex=pattern)
        products = products.filter(categories)
    if "min_price" in options:
        products = products.filter(price__gte=options["min_price"])
    if "max_price" in options:
        products = products.filter(price__lte=options["max_price"])
    if options["in_stock"]:
        products = products.filter(inventory__gt=0)

    ordering = {
        "featured": ("id",),
        "price-low": ("price", "id"),
        "price-high": ("-price", "id"),
        "name": (Lower("name"), "id"),
    }
    products = products.order_by(*ordering[options["sort"]])
    paginator = ProductPagination()
    page = paginator.paginate_queryset(products, request)
    serializer = ProductSerializer(page, many=True)
    return paginator.get_paginated_response(serializer.data)


@api_view(['GET'])
def product_detail(request, id):
    product = get_object_or_404(Product, id=id, status="active")
    return Response(ProductSerializer(product, context={"request": request}).data)