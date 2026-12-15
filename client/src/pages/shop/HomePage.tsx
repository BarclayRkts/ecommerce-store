import { RotateCcw, Sprout, Truck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "@/components/shop/ProductCard";
import { getImageUrl } from "@/utils/helper";
import useShopProducts from "./useShopProducts";

const heroImage = getImageUrl("/media/products/22.7.1_home_rugs-108__86440.webp");

const HomePage = () => {
  const { loading, error, products } = useShopProducts("");
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  return (
    <main className="home-page-main">
      <section className="home-hero" aria-labelledby="home-hero-heading">
        {heroImage && !heroImageFailed && (
          <img
            className="home-hero-image"
            src={heroImage}
            alt=""
            onError={() => setHeroImageFailed(true)}
          />
        )}
        <div className="home-hero-copy">
          <h1 id="home-hero-heading">A more inspired day starts here</h1>
          <p>Thoughtful desk and home accessories for a calmer, brighter space.</p>
          <Link to="/shop" className="home-hero-button">Shop Now</Link>
        </div>
      </section>

      <section className="home-benefits" aria-label="Shopping benefits">
        <div className="home-benefits-inner">
          <div className="home-benefit">
            <Truck aria-hidden="true" />
            <p><strong>Free shipping</strong><span>On orders over $50</span></p>
          </div>
          <div className="home-benefit">
            <RotateCcw aria-hidden="true" />
            <p><strong>Easy returns</strong><span>30-day returns</span></p>
          </div>
          <div className="home-benefit">
            <Sprout aria-hidden="true" />
            <p><strong>Small business</strong><span>Big on good spaces</span></p>
          </div>
        </div>
      </section>

      <section className="home-featured" aria-labelledby="featured-heading">
        <div className="home-featured-heading">
          <h2 id="featured-heading">Featured Products</h2>
          <Link to="/shop">View all</Link>
        </div>
        {loading ? (
          <p role="status">Loading featured products...</p>
        ) : error ? (
          <p role="alert" className="shop-page-error">Unable to load featured products.</p>
        ) : products.length > 0 ? (
          <div className="home-featured-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p>New finds are on the way. Explore the shop to check back soon.</p>
        )}
      </section>
    </main>
  );
};

export default HomePage;
