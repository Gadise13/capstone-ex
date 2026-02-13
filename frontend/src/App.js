import { Route, Navigate, Routes } from "react-router-dom";
import SignUp from "./pages/Signup";
import Signin from "./pages/Signin";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import Profile from "./pages/Profile"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/signin" replace />} />

      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<SignUp />} />

      <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />

      <Route path="/profile" element={<Profile />} />

      <Route path="*" element={<Navigate to="/signin" replace />} />
    </Routes>
  );
}
