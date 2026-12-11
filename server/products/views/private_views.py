from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from ..models import Product
from ..helpers.pagination import ProductPagination
from ..helpers.serializers import ProductSerializer
from rest_framework.response import Response


@api_view(['GET'])
def product_list(request):
    products = Product.objects.order_by("id")
    paginator = ProductPagination()
    page = paginator.paginate_queryset(products, request)
    serializer = ProductSerializer(page, many=True)
    return paginator.get_paginated_response(serializer.data)


@api_view(['GET'])
def product_detail(request, id):
    product = get_object_or_404(Product, id=id)
    return Response(ProductSerializer(product).data)

@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser, JSONParser])
def product_create(request):
    is_bulk = isinstance(request.data, list)
    serializer = ProductSerializer(data=request.data, many=is_bulk)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)

@api_view(['DELETE'])
def product_delete(request, id):
    try:
        product = Product.objects.get(id=id)
        product.delete()
        return Response(status=204)
    except Product.DoesNotExist:
        return Response(status=404)

@api_view(['PUT'])
def product_update(request, id):
    try:
        product = Product.objects.get(id=id)
    except Product.DoesNotExist:
        return Response(status=404)
    serializer = ProductSerializer(product, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)