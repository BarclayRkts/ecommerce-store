export interface ShopFilterState {
  categories: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
}

interface ProductFiltersProps {
  filters: ShopFilterState;
  onChange: (filters: ShopFilterState) => void;
}

const categories = ["Mugs", "Desk Accessories", "Notebooks", "Planters", "Lighting"];

const toggleValue = (values: string[], value: string) =>
  values.includes(value) ? values.filter((item) => item !== value) : [...values, value];

const ProductFilters = ({ filters, onChange }: ProductFiltersProps) => (
  <aside className="shop-product-filters">
    <h2 className="shop-product-filters-heading">Filters</h2>

    <fieldset className="shop-product-filters-category">
      <legend className="shop-product-filters-label-heading">Category</legend>
      <div className="shop-product-filters-category-options">
        <label className="shop-product-filters-category-label">
          <input
            type="checkbox"
            checked={filters.categories.length === 0}
            onChange={() => onChange({ ...filters, categories: [] })}
            className="shop-product-filters-checkbox"
          />
          All Products
        </label>
        {categories.map((category) => (
          <label key={category} className="shop-product-filters-category-label">
            <input
              type="checkbox"
              checked={filters.categories.includes(category)}
              onChange={() => onChange({ ...filters, categories: toggleValue(filters.categories, category) })}
              className="shop-product-filters-checkbox"
            />
            {category}
          </label>
        ))}
      </div>
    </fieldset>

    <fieldset className="shop-product-filters-price">
      <legend className="shop-product-filters-screen-reader-label">Price</legend>
      <p className="shop-product-filters-label-heading">Price</p>
      <p className="shop-product-filters-price-label">
        ${filters.minPrice} <span className="shop-product-filters-price-separator">–</span> ${filters.maxPrice}{filters.maxPrice === 100 ? "+" : ""}
      </p>
      <div className="shop-product-filters-slider-container">
        <div className="shop-product-filters-slider-track" />
        <div
          className="shop-product-filters-slider-selection"
          style={{ left: `${filters.minPrice}%`, right: `${100 - filters.maxPrice}%` }}
        />
        <input
          type="range"
          aria-label="Minimum price"
          min="0"
          max="100"
          value={filters.minPrice}
          onChange={(event) => onChange({ ...filters, minPrice: Math.min(Number(event.target.value), filters.maxPrice) })}
          className="shop-product-filters-price-slider"
        />
        <input
          type="range"
          aria-label="Maximum price"
          min="0"
          max="100"
          value={filters.maxPrice}
          onChange={(event) => onChange({ ...filters, maxPrice: Math.max(Number(event.target.value), filters.minPrice) })}
          className="shop-product-filters-price-slider"
        />
      </div>
    </fieldset>

    <fieldset className="shop-product-filters-availability">
      <legend className="shop-product-filters-screen-reader-label">Availability</legend>
      <p className="shop-product-filters-label-heading">Availability</p>
      <label className="shop-product-filters-availability-label">
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(event) => onChange({ ...filters, inStockOnly: event.target.checked })}
          className="shop-product-filters-checkbox"
        />
        In Stock Only
      </label>
    </fieldset>
  </aside>
);

export default ProductFilters;