import { Route, Routes } from "react-router-dom"
import AppLayout from "./components/layout/AppLayout"
import AdminDashboard from "./pages/AdminDashboard"
import { Departments } from "./pages/Departments"
import Register from "./pages/auth/Register"
import Login from "./pages/auth/Login"


function App() {
 

  return (
   <Routes>
    <Route element={<AppLayout/>}>
    <Route index element={<AdminDashboard/>} />
    <Route path="/departments" element={<Departments/>}/>
    </Route>

    <Route path="/register" element={<Register/>}/>
    <Route path="/login" element={<Login/>}/>

   </Routes>
  )
}

export default App
