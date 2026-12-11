from django.contrib import admin
from .views import private_views, public_views
from django.urls import path

urlpatterns = [
    path('', private_views.product_list, name='product_list'),
    path('create/', private_views.product_create, name='product_create'),
    path('<int:id>/', private_views.product_detail, name='product_detail'),
    path('<int:id>/delete/', private_views.product_delete, name='product_delete'),
    path('<int:id>/update/', private_views.product_update, name='product_update'),
    path('shop/', public_views.product_list, name='public_product_list'),
    path('shop/<int:id>/', public_views.product_detail, name='public_product_detail'),
]
