const QuantitySelector = ({ quantity, onChange }: { quantity: number; onChange: (quantity: number) => void }) => (
  <div className="shop-quantity-selector">
    <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => onChange(quantity - 1)} className="shop-quantity-selector-decrease">−</button>
    <span aria-label="Quantity" aria-live="polite" className="shop-quantity-selector-value">{quantity}</span>
    <button type="button" aria-label="Increase quantity" onClick={() => onChange(quantity + 1)} className="shop-quantity-selector-increase">+</button>
  </div>
);

export default QuantitySelector;
