
import { Outlet } from "react-router-dom";
import EmployeeSideBar from "./employeeSidebar";
import EmployeeHeader from "./employeeHeader";

export default function EmployeeLayout() {
  return (
    <div className="min-h-screen bg-[#f7f9fc]">
      <EmployeeSideBar />

      <div className="min-h-screen lg:pl-64">
        <EmployeeHeader />

        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-[1600px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
