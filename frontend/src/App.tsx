import { Route, Routes } from "react-router-dom"
import AppLayout from "./components/layout/AppLayout"
import AdminDashboard from "./pages/AdminDashboard"
import { Departments } from "./pages/Departments"
import Register from "./pages/auth/Register"
import Login from "./pages/auth/Login"
import { RequiredRole } from "./components/RequiredRoles"
import EmployeeManagementLayout from "./components/layout/employeeMangement/EmployeeManageLayout"
import EmployeeDashboard from "./pages/employee/EmployeeDashboard"
import EmployeeList from "./pages/employee/AllEmployee"
import AddEmployee from "./pages/employee/addEmployee"
import Attendance from "./pages/employee/Attendence"
import LeaveRequests from "./pages/employee/LeaveRequest"
import ShiftSchedules from "./pages/employee/ShiftSchedules"
import Payroll from "./pages/employee/Payroll"
import UserManagement from "./pages/Admin/UserManagement"


function App() {
 

  return (
   <Routes>
    <Route element={<RequiredRole roles={["Hospital administrator"]}><AppLayout/></RequiredRole>}>
       <Route path="/admin" element={<AdminDashboard/>} />
       <Route path="/departments" element={<Departments/>}/>
       <Route path="/userManage" element={<UserManagement/>}/>
    </Route>
   
      <Route path="/" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
  
  <Route element={<RequiredRole roles={["HR Manager"]}> <EmployeeManagementLayout/></RequiredRole>}>
  <Route path="/employeeDashboard" element={<EmployeeDashboard/>}/>
  <Route path="/employeesList" element={<EmployeeList/>}/>
  <Route path="/employeeAdd" element={<AddEmployee/>}/>
  <Route path="/employeeDepartments" element={<Departments/>}/>
  <Route path="/employeesAttendance" element={<Attendance/>}/>
  <Route path="/employeesLeaves" element={<LeaveRequests/>}/>
  <Route path="/employeesShifts" element={<ShiftSchedules/>}/>
  <Route path="/employeesPayroll" element={<Payroll/>}/>
  </Route>

   </Routes>
  )
}

export default App
