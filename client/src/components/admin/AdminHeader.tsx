// src/components/admin/AdminHeader.tsx

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-header">
      <div>
        <h1 className="admin-header-title">Products</h1>

        <p className="admin-header-description">
          Manage your store inventory and product catalog.
        </p>
      </div>

      <Button
        size="lg"
        className="admin-header-action"
        onClick={() => navigate("/admin/products/new")}
      >
        <Plus className="admin-header-add-icon" />
        Add Product
      </Button>
    </div>
  );
};

export default AdminHeader;
