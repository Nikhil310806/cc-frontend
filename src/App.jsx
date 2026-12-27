import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Admin from "./pages/Admin.jsx";
import InstitutionLogin from "./pages/InstitutionLogin.jsx";
import InstitutionRegister from "./pages/InstitutionRegister.jsx";
import InstitutionDashboard from "./pages/InstitutionDashboard.jsx";
import StudentLogin from "./pages/StudentLogin.jsx";
import StudentRegister from "./pages/StudentRegister.jsx";
import Student from "./pages/Student.jsx";
import Verifier from "./pages/Verifier.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Admin />} />

      <Route path="/institution-login" element={<InstitutionLogin />} />
      <Route path="/institution-register" element={<InstitutionRegister />} />
      <Route path="/institution" element={<InstitutionDashboard />} />

      <Route path="/login" element={<StudentLogin />} />
      <Route path="/register" element={<StudentRegister />} />
      <Route path="/student" element={<Student />} />

      <Route path="/verifier" element={<Verifier />} />
    </Routes>
  );
}

export default App;
