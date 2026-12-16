from django.test import TestCase
from django.contrib.auth import get_user_model
from unittest.mock import patch


class CsrfCorsTests(TestCase):
    def test_csrf_cookie_response_allows_frontend_credentials(self):
        response = self.client.get("/users/csrf/", HTTP_ORIGIN="http://localhost:5173")

        self.assertEqual(response.status_code, 200)
        self.assertIn("csrftoken", response.cookies)
        self.assertEqual(response["Access-Control-Allow-Origin"], "http://localhost:5173")
        self.assertEqual(response["Access-Control-Allow-Credentials"], "true")

    def test_cart_preflight_allows_frontend_credentials(self):
        response = self.client.options(
            "/cart/add/11/",
            HTTP_ORIGIN="http://localhost:5173",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
            HTTP_ACCESS_CONTROL_REQUEST_HEADERS="content-type,x-csrftoken",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response["Access-Control-Allow-Origin"], "http://localhost:5173")
        self.assertEqual(response["Access-Control-Allow-Credentials"], "true")


class RegistrationTests(TestCase):
    def test_new_user_can_register(self):
        response = self.client.post(
            "/users/register/",
            {"username": "new-user", "email": "test@example.test", "password": "some-password"},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 201)
        self.assertTrue(get_user_model().objects.get(username="new-user").check_password("some-password"))

    def test_existing_username_returns_specific_error(self):
        get_user_model().objects.create_user(username="existing", password="some-password")

        response = self.client.post(
            "/users/register/",
            {"username": "existing", "email": "test@example.test", "password": "some-password"},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.json()["error"], "Username is already taken.")

    def test_unexpected_error_is_not_reported_as_invalid_registration(self):
        with patch("django.contrib.auth.models.User.objects.create_user", side_effect=RuntimeError("test failure")):
            with self.assertRaises(RuntimeError):
                self.client.post(
                    "/users/register/",
                    {"username": "new-user", "email": "test@example.test", "password": "some-password"},
                    content_type="application/json",
                )

