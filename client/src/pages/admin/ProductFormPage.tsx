// src/pages/admin/ProductFormPage.tsx

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AdminSidebar from "@/components/admin/Sidebar/AdminSidebar";
import ExistingProductImage from "@/components/admin/ProductsTab/Table/ExistingProductImage";
import { useNavigate, useParams } from "react-router-dom";
import { createProduct } from "@/services/admin/productsapi";
import { useState } from "react";

const ProductFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isCreating = id === "new";
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isCreating) {
      setError("Editing products is not yet available.");
      return;
    }

    setError(null);
    const formData = new FormData(event.currentTarget);
    if (!formData.get("sku")) formData.delete("sku");
    const image = formData.get("image");
    if (image instanceof File && image.size === 0 && !image.name) {
      formData.delete("image");
    }

    try {
      await createProduct(formData);
      navigate("/admin/products");
    } catch (error) {
      console.error("Failed to create product:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to create product. Please try again.",
      );
    }
  };

  return (
    <div className="admin-product-form-page">
      <AdminSidebar />

      <main className="admin-product-form-main">
        <div className="admin-product-form-content">
          <div className="admin-product-form-header">
            <div>
              <h1 className="admin-product-form-title">
                {isCreating ? "Add Product" : "Edit Product"}
              </h1>

              <p className="admin-product-form-description">
                {isCreating
                  ? "Add a new product to your catalog."
                  : "Update product details and inventory."}
              </p>
            </div>

            <Button
              variant="outline"
              onClick={() => navigate("/admin/products")}
            >
              Back to Products
            </Button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="admin-product-form"
          >
            {error && (
              <div role="alert" className="admin-product-form-error">
                {error}
              </div>
            )}
            <div className="admin-product-form-fields">
              {/* Product Name */}
              <div>
                <label className="admin-product-form-label">
                  Product Name
                </label>

                <Input
                  name="name"
                  required
                  defaultValue={isCreating ? "" : "Ceramic Mug"}
                />
              </div>

              {/* Description */}
              <div>
                <label className="admin-product-form-label">
                  Description
                </label>

                <textarea
                  name="description"
                  required
                  rows={6}
                  defaultValue={
                    isCreating
                      ? ""
                      : "A sturdy, handmade-feel ceramic mug for coffee, tea, or any favorite beverage."
                  }
                  className="admin-product-form-textarea"
                />
              </div>

              {/* Category + Status */}
              <div className="admin-product-form-field-pair">
                <div>
                  <label className="admin-product-form-label">
                    Category
                  </label>

                  <Select name="category" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="mugs">Mugs</SelectItem>

                      <SelectItem value="desk-accessories">
                        Desk Accessories
                      </SelectItem>

                      <SelectItem value="notebooks">Notebooks</SelectItem>

                      <SelectItem value="planters">Planters</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="admin-product-form-label">
                    Status
                  </label>

                  <Select name="status" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>

                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Price + Inventory */}
              <div className="admin-product-form-field-pair">
                <div>
                  <label className="admin-product-form-label">
                    Price
                  </label>

                  <Input
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    defaultValue={isCreating ? "" : "16"}
                  />
                </div>

                <div>
                  <label className="admin-product-form-label">
                    Inventory
                  </label>

                  <Input
                    name="inventory"
                    type="number"
                    min="0"
                    step="1"
                    required
                    defaultValue={isCreating ? "" : "120"}
                  />
                </div>
              </div>

              {/* SKU */}
              <div>
                <label className="admin-product-form-label">SKU</label>

                <Input name="sku" defaultValue={isCreating ? "" : "MUG-001"} />
              </div>

              {/* Image Upload */}
              <div className="admin-product-form-upload">
                <p className="admin-product-form-upload-title">Upload Product Images</p>

                <p className="admin-product-form-upload-hint">
                  Drag and drop files here or click to browse
                </p>

                <input
                  type="file"
                  id="product-image"
                  name="image"
                  accept="image/*"
                  className="admin-product-form-file-input"
                />

                <label
                  htmlFor="product-image"
                  className="admin-product-form-upload-button"
                >
                  Choose Files
                </label>
              </div>

              {!isCreating && id && (
                <ExistingProductImage key={id} productId={id} />
              )}

              {/* Actions */}
              <div className="admin-product-form-actions">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/admin/products")}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  className="admin-product-form-submit"
                >
                  {isCreating ? "Create Product" : "Save Product"}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default ProductFormPage;
