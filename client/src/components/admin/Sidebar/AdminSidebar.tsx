
import SidebarItem from "./SidebarItem";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
} from "lucide-react";

const AdminSidebar = () => {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand">
        <h1 className="admin-sidebar-brand-title">Moss & Oak</h1>
      </div>

      <nav className="admin-sidebar-navigation">
        <SidebarItem
          to="/admin/dashboard"
          icon={<LayoutDashboard size={24} />}
          label="Dashboard"
        />

        <SidebarItem
          to="/admin/products"
          icon={<Package size={24} />}
          label="Products"
        />

        <SidebarItem
          to="/admin/orders"
          icon={<ShoppingCart size={24} />}
          label="Orders"
        />

        <SidebarItem
          to="/admin/customers"
          icon={<Users size={24} />}
          label="Customers"
        />

        <SidebarItem
          to="/admin/settings"
          icon={<Settings size={24} />}
          label="Settings"
        />
      </nav>
    </aside>
  );
};
export default AdminSidebar;
