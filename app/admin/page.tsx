import AdminGuard from "@/componants/auth/admin-guard";
import React from "react";

const AdminPage = () => {
  return (
    <AdminGuard>
      <div>this is Admin Page</div>
    </AdminGuard>
  );
};

export default AdminPage;
