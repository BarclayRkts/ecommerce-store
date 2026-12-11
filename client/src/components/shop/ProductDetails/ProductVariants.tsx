const colors = [
  { name: "Sage", value: "#a9bf9f" },
  { name: "Cream", value: "#e5ddcf" },
  { name: "Charcoal", value: "#494a50" },
  { name: "Forest", value: "#284833" },
];

const ProductVariants = ({ color, onChange }: { color: string; onChange: (color: string) => void }) => (
  <fieldset className="shop-product-variants">
    <legend className="shop-product-variants-label"><span className="shop-product-variants-label-heading">Color:</span> {color}</legend>
    <div className="shop-product-variants-options">
      {colors.map((option) => (
        <button
          key={option.name}
          type="button"
          aria-label={option.name}
          aria-pressed={color === option.name}
          onClick={() => onChange(option.name)}
          style={{ backgroundColor: option.value }}
          className={`shop-product-variants-option ${color === option.name ? "shop-product-variants-option-selected" : ""} `}
        />
      ))}
    </div>
  </fieldset>
);

export default ProductVariants;
