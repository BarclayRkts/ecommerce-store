const AddToCartButton = ({ onClick, disabled }: { onClick: () => void; disabled: boolean }) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className="shop-add-to-cart-button"
  >
    Add to Cart
  </button>
);

export default AddToCartButton;
