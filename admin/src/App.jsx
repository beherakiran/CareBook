import { Navigate, Route, Routes } from "react-router-dom"
import AdminAuthProvider from "./context/AdminAuthProvider"
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Dashboard";


function App() {
  return (
     <AdminAuthProvider>
        <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<AdminLogin/>}/>
        <Route path="/dashboard" element={<Dashboard/>} />
        </Routes>
    </AdminAuthProvider>
  )
}

export default App;