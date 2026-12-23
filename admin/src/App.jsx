import { Navigate, Route, Routes } from "react-router-dom"
import AdminAuthProvider from "./context/AdminAuthProvider"
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";
import Services from "./pages/Services";
import ServiceForm from "./pages/serviceForm";
import Slots from "./pages/Slots";
import SlotForm from "./pages/SlotForm";
import Appointments from "./pages/Appointments";


function App() {
  return (
     <AdminAuthProvider>
        <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<AdminLogin/>}/>
       
        <Route element={<AdminProtectedRoute />}>
         <Route element={<AdminLayout />}>
         <Route path="/dashboard" element={<Dashboard/>} />
         <Route path="/services" element={<Services />} />
         <Route path="/services/add" element={<ServiceForm />} />
         <Route path="/services/edit/:id" element={<ServiceForm />} />
         <Route path="/slots" element={<Slots />} />
         <Route path="/slots/add" element={<SlotForm />} />
         <Route path="/slots/edit/:id" element={<SlotForm />} />
         <Route path="/appointments" element={<Appointments />} />
         </Route>
        </Route>
        </Routes>
    </AdminAuthProvider>
  )
}

export default App;