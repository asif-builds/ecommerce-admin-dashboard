import { Sidebar } from "../components/Sidebar";
import { Topbar } from "../components/Topbar";
import { Pageheader } from "../components/Pageheader";
import { Outlet } from "react-router-dom";

export const DashboardLayout = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <Pageheader />
        <div className="flex-1 bg-gray-100 p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
