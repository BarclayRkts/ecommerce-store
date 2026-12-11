from django.test import TestCase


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
