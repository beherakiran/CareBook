
import { BrowserRouter, Route, Routes } from "react-router-dom"
import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home";
import Register from "./pages/Register";



function App() {
  return (
    <BrowserRouter>
     <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
        </Route>
     </Routes>
    </BrowserRouter>
  )
}

export default App;