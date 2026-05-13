import { Routes , Route} from "react-router-dom";
import Home from "./Pages/Home";
import AboutUs from "./Pages/AboutUs";
import Programs from "./Components/Programs";
import Login from "./Pages/Login";
import FarmerDashboard from "./Pages/FarmerDashboard";
import ComplianceOfficer from "./Pages/ComplianceOfficer";
import GovernmentAuditor from "./Pages/GovernmentAuditor";
import RuralOfficerDashboard from "./Pages/RuralOfficerDashboard";
import AdminDashboard from "./Pages/AdminDashboard";
import ForgotPassword from "./Components/ForgotPassword";
import Register from "./Components/Register";
import ProgramManagerDashboard from "./Pages/ProgramManagerDashboard";
export default function App() {
  return (
      <Routes >
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/farmerdashboard" element={<FarmerDashboard />} />
        <Route path="/complianceofficer" element={<ComplianceOfficer />} />
        <Route path="/governmentauditor" element={<GovernmentAuditor />} />
        <Route path="/programmanager" element={<ProgramManagerDashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/ruralofficerdashboard" element={<RuralOfficerDashboard />} />
      </Routes>
  )
}