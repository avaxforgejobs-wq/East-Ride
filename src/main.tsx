import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import CustomerHome from './pages/CustomerHome.tsx'
import RoleSelect from './pages/RoleSelect.tsx'
import Splash from './pages/Splash.tsx'
import CustomerSignup from './pages/signup/CustomerSignup.tsx'
import VerifyEmail from './pages/signup/VerifyEmail.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/home" element={<RoleSelect />} />
        <Route path="/signup/customer" element={<CustomerSignup />} />
        <Route path="/signup/customer/verify" element={<VerifyEmail />} />
        <Route path="/signup/customer/profile" element={<CustomerHome />} />
        <Route path="/dashboard" element={<CustomerHome />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
