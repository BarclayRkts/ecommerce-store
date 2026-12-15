from django.contrib import admin
from . import views
from django.urls import path


urlpatterns = [
    # path('', private_views.product_list, name='product_list'),
    path('add/', views.add_to_cart, name='add_to_cart'),
    path('summary/', views.cart_summary, name='cart_summary'),
    path('update/', views.update_cart_item, name='update_cart_item'),
]