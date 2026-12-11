import AdminSidebar from "@/components/admin/Sidebar/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import ProductFilters from "@/components/admin/ProductsTab/ProductFilters";
import ProductTable from "@/components/admin/ProductsTab/Table/ProductTable";
// import type { Product } from "@/types/Product";

const ProductsPage = () => {

  return (
    <div className="admin-products-page">
      <AdminSidebar />

      <main className="admin-products-main">
        <AdminHeader />

        <ProductFilters />

        <ProductTable />
      </main>
    </div>
  );
};

export default ProductsPage;
