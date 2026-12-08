import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import AdminRoute from "../../../routes/AdminRoute";
import AdminSidebar from "./AdminSidebar";

export default function AdminDashboard() {
    const { user: me } = useSelector((state) => state.auth);

    return (
        <AdminRoute me={me}>
            {/* full width override */}
            <div className="w-full max-w-none flex flex-col lg:flex-row min-h-[80vh]">
                <AdminSidebar />

                {/* content area */}
                <main className="flex-1 p-2 sm:p-4 lg:p-5 bg-base-100 w-full">
                    <Outlet />
                </main>
            </div>
        </AdminRoute>
    );
}
