from django.contrib import admin
from . import views
from django.urls import path


urlpatterns = [
    # path('', private_views.product_list, name='product_list'),
    path('add/', views.add_to_cart, name='add_to_cart'),
]