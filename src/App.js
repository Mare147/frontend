import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Stranice
import LandingPage from "./pages/LandingPage";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Predavanja from "./pages/Predavanja";
import Pitanja from "./pages/Pitanja";
import ZabranjeneRijeci from "./pages/ZabranjeneRijeci";

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing */}
        <Route index element={<LandingPage />} />

        {/* Auth */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* User dashboard */}
        <Route path="/user_dashboard" element={<UserDashboard />} />
        <Route path="/user_dashboard/predavanja" element={<Predavanja />} />
        <Route path="/user_dashboard/pitanja" element={<Pitanja />} />

        {/* Admin dashboard */}
        <Route path="/admin_dashboard" element={<AdminDashboard />} />
        <Route path="/admin_dashboard/predavanja" element={<Predavanja />} />
        <Route path="/admin_dashboard/useri" element={<UserDashboard />} />
        <Route path="/admin_dashboard/pitanja" element={<Pitanja />} />
        <Route path="/admin_dashboard/zabranjene_rijeci" element={<ZabranjeneRijeci />} />
      </Routes>
    </Router>
  );
}

export default App;
