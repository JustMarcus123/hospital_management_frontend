
import { Outlet } from "react-router-dom";
import EmployeeHeader from "./Header";
import EmployeeSideBar from "./SideBar";

export default function EmployeeManagementLayout() {
  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      {/* Sidebar */}
      <EmployeeSideBar />

      {/* Main Content */}
      <div className="min-h-screen lg:pl-64">
        {/* Header */}
        <EmployeeHeader />

        {/* Page Content */}
        <main className="px-5 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto w-full max-w-[1600px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
