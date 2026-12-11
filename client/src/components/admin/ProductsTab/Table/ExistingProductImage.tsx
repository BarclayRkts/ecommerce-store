import { useEffect, useState } from "react";
import { getProduct } from "@/services/admin/productsapi";
import type { Product } from "@/types/Product";
import { getImageUrl } from "@/utils/helper";

interface ExistingProductImageProps {
  productId: string;
}

const ExistingProductImage = ({ productId }: ExistingProductImageProps) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadProduct = async () => {
      try {
        const product = await getProduct(productId);
        if (!active) return;
        setProduct(product);
      } catch (error) {
        if (!active) return;
        console.error("Failed to load product image:", error);
        setError(
          error instanceof Error && error.message === "Product not found."
            ? error.message
            : "Failed to load product image.",
        );
      }
    };

    loadProduct();
    return () => {
      active = false;
    };
  }, [productId]);

  const imageUrl = product ? getImageUrl(product.image) : null;

  return (
    <div>
      <p className="admin-existing-product-image-label">Existing Image</p>

      {error ? (
        <p role="alert" className="admin-existing-product-image-error">
          {error}
        </p>
      ) : !product ? (
        <p>Loading product image...</p>
      ) : imageUrl ? (
        <img
          src={imageUrl}
          alt={product.name}
          className="admin-existing-product-image"
          onError={() => setError("Failed to display product image.")}
        />
      ) : (
        <p className="admin-existing-product-image-empty">No image uploaded.</p>
      )}
    </div>
  );
};

export default ExistingProductImage;
