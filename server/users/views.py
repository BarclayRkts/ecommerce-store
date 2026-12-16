from django.http import JsonResponse
from rest_framework.response import Response
from django.shortcuts import render
from django.contrib.auth import authenticate, login, logout
from django.db import IntegrityError, transaction
from rest_framework.decorators import api_view
from django.views.decorators.csrf import ensure_csrf_cookie
from django.middleware.csrf import get_token

# Create your views here.
@api_view(['GET'])
@ensure_csrf_cookie
def get_csrf_token(request):
    return JsonResponse({"csrfToken": get_token(request)})

@api_view(['POST'])
def login_user(request):
    username = request.data.get('username')
    password = request.data.get('password')
    
    user = authenticate(request, username=username, password=password)
    
    if user is not None:
        login(request, user)  # Creates a session cookie (or return a JWT/Token here)
        return Response({'message': 'Login successful', 'username': user.username}, status=200)
    
    return Response({'error': 'Invalid credentials'}, status=401)

@api_view(['POST'])
def logout_user(request):
    logout(request)
    return Response({'message': 'Logout successful'}, status=200)

@api_view(['POST'])
def register_user(request):
    if request.method == 'POST':
        username = request.data.get('username')
        password = request.data.get('password')
        email = request.data.get('email')
        if username and password and email:
            from django.contrib.auth.models import User
            try:
                with transaction.atomic():
                    user = User.objects.create_user(username=username, password=password, email=email)
                return Response({'message': 'User registered successfully', 'username': user.username}, status=201)
            except IntegrityError:
                if User.objects.filter(username=User.normalize_username(username)).exists():
                    return Response({'error': 'Username is already taken.'}, status=400)
                raise
        return Response({'error': 'Username, password, and email are required'}, status=400)
    return Response({'error': 'Invalid request method'}, status=405)