import './App.css';

import Register from "./Pages/Register";
import Landing from "./Pages/Landing";
import Login from "./Pages/Login";

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import DonorHome from './Components/DonorHome';
import DonatePage from "./Components/DonatePage";
import CartPage from "./Components/CartPage";

import AdminHome from './Pages/AdminHome';
import About from "./Pages/About";
import Contact from "./Pages/Contact";

// NGO COMPONENTS
import NgoSelector from './Components/NgoSelector';
import NgoDashboard from './Components/NgoDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* ADMIN ROUTE */}
        <Route path="/adminhome" element={<AdminHome />} />

        {/* DONOR ROUTES */}
        <Route path="/donorhome" element={<DonorHome />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/cart" element={<CartPage />} />

        {/* NGO ROUTES - These open in new pages */}
        <Route path="/ngo/select" element={<NgoSelector />} />
        <Route path="/ngo/dashboard" element={<NgoDashboard />} />
        
        {/* Redirect /ngo to /ngo/select */}
        <Route path="/ngo" element={<Navigate to="/ngo/select" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;