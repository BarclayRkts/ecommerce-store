import { ImageOff } from "lucide-react";
import { useState } from "react";

const views = [
  { label: "Full view", scale: 1, position: "center" },
  { label: "Closer view", scale: 1.15, position: "center" },
  { label: "Top detail", scale: 1.4, position: "center top" },
  { label: "Surface detail", scale: 1.7, position: "left bottom" },
];

const ProductGallery = ({ image, name }: { image: string | null; name: string }) => {
  const [selected, setSelected] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  if (!image || imageFailed) {
    return (
      <div className="shop-product-gallery-placeholder">
        <span className="shop-product-gallery-placeholder-content"><ImageOff size={28} />Image coming soon</span>
      </div>
    );
  }

  return (
    <div className="shop-product-gallery">
      <div className="shop-product-gallery-thumbnails">
        {views.map((view, index) => (
          <button
            key={view.label}
            type="button"
            aria-label={view.label}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={`shop-product-gallery-thumbnail ${selected === index ? "shop-product-gallery-thumbnail-selected" : "shop-product-gallery-thumbnail-unselected"} `}
          >
            <img src={image} alt="" className="shop-product-gallery-image" style={{ transform: `scale(${view.scale})`, transformOrigin: view.position }} />
          </button>
        ))}
      </div>
      <div className="shop-product-gallery-main-image">
        <img
          src={image}
          alt={`${name}, ${views[selected].label.toLowerCase()}`}
          onError={() => setImageFailed(true)}
          className="shop-product-gallery-image"
          style={{ transform: `scale(${views[selected].scale})`, transformOrigin: views[selected].position }}
        />
      </div>
    </div>
  );
};

export default ProductGallery;
