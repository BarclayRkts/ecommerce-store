import AdminSidebar from "@/components/admin/Sidebar/AdminSidebar";

interface AdminSectionPageProps {
  title: string;
  description: string;
}

const AdminSectionPage = ({
  title,
  description,
}: AdminSectionPageProps) => {
  return (
    <div className="admin-section-page">
      <AdminSidebar />

      <main className="admin-section-main">
        <h1 className="admin-section-title">{title}</h1>
        <p className="admin-section-description">{description}</p>
      </main>
    </div>
  );
};

export default AdminSectionPage;
