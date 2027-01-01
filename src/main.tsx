import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import CustomerHome from './pages/CustomerHome.tsx'
import FareOffer from './pages/FareOffer.tsx'
import FindingDriver from './pages/FindingDriver.tsx'
import PlanRide from './pages/PlanRide.tsx'
import RideOptions from './pages/RideOptions.tsx'
import RoleSelect from './pages/RoleSelect.tsx'
import Login from './pages/Login.tsx'
import Splash from './pages/Splash.tsx'
import IncomingRequest from './pages/driver/IncomingRequest.tsx'
import DriverDocuments from './pages/driver/DriverDocuments.tsx'
import DriverVerification from './pages/driver/DriverVerification.tsx'
import CustomerSignup from './pages/signup/CustomerSignup.tsx'
import VerifyEmail from './pages/signup/VerifyEmail.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/home" element={<RoleSelect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup/customer" element={<CustomerSignup />} />
        <Route path="/signup/customer/verify" element={<VerifyEmail />} />
        <Route path="/signup/customer/profile" element={<CustomerHome />} />
        <Route path="/signup/driver" element={<CustomerSignup />} />
        <Route path="/signup/driver/verify" element={<VerifyEmail />} />
        <Route path="/signup/driver/documents" element={<DriverDocuments />} />
        <Route path="/signup/driver/verification" element={<DriverVerification />} />
        <Route path="/dashboard" element={<CustomerHome />} />
        <Route path="/plan-ride" element={<PlanRide />} />
        <Route path="/ride-options" element={<RideOptions />} />
        <Route path="/fare-offer" element={<FareOffer />} />
        <Route path="/finding-driver" element={<FindingDriver />} />
        <Route path="/driver/incoming" element={<IncomingRequest />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
