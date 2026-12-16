import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { getCsrfToken } from "../src/services/auth/authApi";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import ProductsPage from "./pages/admin/ProductsPage";
import ProductFormPage from "./pages/admin/ProductFormPage";
import OrdersPage from "./pages/admin/OrdersPage";
import AdminSectionPage from "./pages/admin/AdminSectionPage";
import HomePage from "./pages/shop/HomePage";
import ShopPage from "./pages/shop/ShopPage";
import ProductDetailsPage from "./pages/shop/ProductDetailsPage";
import ShopLayout from "./pages/shop/ShopLayout";
import CartPage from "./pages/shop/CartPage";
import CartProvider from "./context/CartProvider";

const App = () => {
  useEffect(() => {
    getCsrfToken();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <LoginPage />
          }
        />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<CartProvider><ShopLayout /></CartProvider>}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route
            path="/products/:id"
            element={<ProductDetailsPage />}
          />
        </Route>
        <Route
          path="/admin/dashboard"
          element={
            <AdminSectionPage
              title="Dashboard"
              description="Your store overview is coming soon."
            />
          }
        />
        <Route path="/admin/products" element={<ProductsPage />} />
        <Route path="/admin/products/:id" element={<ProductFormPage />} />
        <Route path="/admin/orders" element={<OrdersPage />} />
        <Route
          path="/admin/customers"
          element={
            <AdminSectionPage
              title="Customers"
              description="Customer management is coming soon."
            />
          }
        />
        <Route
          path="/admin/settings"
          element={
            <AdminSectionPage
              title="Settings"
              description="Store settings are coming soon."
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
