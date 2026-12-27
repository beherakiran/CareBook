
import { BrowserRouter, Route, Routes } from "react-router-dom"
import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "./components/common/ProtectedRoute";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import AppointmentBooking from "./pages/AppointmentBooking";
import MyAppointments from "./pages/MyAppointments";
import About from "./pages/AboutUs";
import Contact from "./pages/ContactUs";

function App() {
  return (
    <BrowserRouter>
     <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/services" element={<Services/>} />
          <Route path="/services/:id" element={<ServiceDetails/>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route element={<ProtectedRoute />}>
              <Route path="/book-appointment" element={<AppointmentBooking/>}/>
              <Route path="/my-appointments"element={<MyAppointments />}/>
          </Route>
        </Route>
     </Routes>
    </BrowserRouter>
  )
}

export default App;