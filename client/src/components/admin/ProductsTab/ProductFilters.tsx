// src/components/admin/ProductFilters.tsx

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const ProductFilters = () => {
  return (
    <div className="admin-product-filters">
      <Input placeholder="Search products..." className="admin-product-filters-control" />

      <Select>
        <SelectTrigger className="admin-product-filters-control">
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>

          <SelectItem value="mugs">Mugs</SelectItem>

          <SelectItem value="desk-accessories">Desk Accessories</SelectItem>

          <SelectItem value="notebooks">Notebooks</SelectItem>

          <SelectItem value="planters">Planters</SelectItem>
        </SelectContent>
      </Select>

      <Select>
        <SelectTrigger className="admin-product-filters-control">
          <SelectValue placeholder="All Status" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>

          <SelectItem value="active">Active</SelectItem>

          <SelectItem value="draft">Draft</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default ProductFilters;
