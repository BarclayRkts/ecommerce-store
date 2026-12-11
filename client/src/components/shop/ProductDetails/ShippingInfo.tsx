import { Box, RotateCcw } from "lucide-react";

const ShippingInfo = () => (
  <div className="shop-shipping-info">
    <p className="shop-shipping-info-item"><Box aria-hidden="true" size={24} className="shop-shipping-info-icon" />Free shipping on orders over $50</p>
    <p className="shop-shipping-info-item"><RotateCcw aria-hidden="true" size={24} className="shop-shipping-info-icon" />30-day returns</p>
  </div>
);

export default ShippingInfo;
