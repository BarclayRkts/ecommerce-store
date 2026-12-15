import { ImageOff } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export interface ShopProduct {
  id: number;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
  image: string | null;
}

const ProductCard = ({ product }: { product: ShopProduct }) => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="shop-product-card">
      <Link to={`/products/${product.id}`} className="shop-product-card-link">
      {product.image && !imageFailed ? (
        <img
          src={product.image}
          alt={product.name}
          onError={() => setImageFailed(true)}
          className="shop-product-card-image"
        />
      ) : (
        <div className="shop-product-card-image-placeholder">
          <span className="shop-product-card-placeholder-content">
            <ImageOff aria-hidden="true" size={28} />
            Image coming soon
          </span>
        </div>
      )}
      <div className="shop-product-card-content">
        <h3 className="shop-product-card-name">{product.name}</h3>
        <p className="shop-product-card-price">${product.price.toFixed(2)}</p>
      </div>
      </Link>
    </article>
  );
};

export default ProductCard;