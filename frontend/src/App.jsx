
import { BrowserRouter, Route, Routes } from "react-router-dom"
import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "./components/common/ProtectedRoute";



function App() {
  return (
    <BrowserRouter>
     <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute />}>

          </Route>
        </Route>
     </Routes>
    </BrowserRouter>
  )
}

export default App;