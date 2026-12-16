from django.urls import path

from . import views

urlpatterns = [
    path("csrf/", views.get_csrf_token, name="csrf"),
    path('login/', views.login_user, name='login_user'),
    path('logout/', views.logout_user, name='logout_user'),
    path('register/', views.register_user, name='register_user'),
]
