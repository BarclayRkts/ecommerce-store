import { Link } from "react-router-dom";

const ShopFooter = () => (
  <footer className="shop-footer">
    <div className="shop-footer-content">
      <Link to="/" className="shop-footer-brand">Moss &amp; Oak</Link>
      <div className="shop-footer-links">
        <span>About</span>
        <span>Help</span>
        <span>Contact</span>
      </div>
    </div>
  </footer>
);

export default ShopFooter;