import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Auth from "../components/Auth/auth";
import Login from "../pages/auth/login/login";
import Unauthorized from "../components/Unauthorized/unauthorized";
import Template from "../template/template";
import AppointmentsList from "../pages/appointments/appointments-list";
import ServicesList from "../pages/appointments/services-list";

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route element={<Template />}>
          {/* Admin */}
          <Route element={<Auth allowedRoles={["admin", "administrador"]} />}>
            <Route path="/appointments" element={<AppointmentsList />} />
            <Route path="/services" element={<ServicesList />} />
          </Route>
          
          {/* Usuario */}
          <Route element={<Auth allowedRoles={["usuario", "user"]} />}>
            <Route path="/appointments" element={<AppointmentsList />} />
          </Route>
        </Route>

        <Route path="/unauthorized" element={<Unauthorized />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
