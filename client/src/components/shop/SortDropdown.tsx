import { ChevronDown } from "lucide-react";

interface SortDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

const SortDropdown = ({ value, onChange }: SortDropdownProps) => (
  <div className="shop-sort-dropdown">
    <label htmlFor="shop-sort" className="shop-sort-dropdown-label">Sort products</label>
    <select
      id="shop-sort"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="shop-sort-dropdown-select"
    >
      <option value="featured">Sort: Best Selling</option>
      <option value="price-low">Price: Low to High</option>
      <option value="price-high">Price: High to Low</option>
      <option value="name">Name: A to Z</option>
    </select>
    <ChevronDown aria-hidden="true" size={18} className="shop-sort-dropdown-chevron-down" />
  </div>
);

export default SortDropdown;