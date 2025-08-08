import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Sidebar from "./pages/Sidebar";
import Dashboard from "./pages/Dashboard";
import UserList from "./pages/UserList";
import Enquiry from "./pages/Enquiry";
import Property from "./pages/Property";
import PropertyDetails from "./pages/PropertyDetails";
import Login from "./pages/Login";

function App() {
  const location = useLocation();

  const shouldShowSidebar = location.pathname !== "/";

  return (
    <div style={{ display: "flex" }}>
      {shouldShowSidebar && <Sidebar />}{" "}
      <div style={{ flex: 1, padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/enquiry" element={<Enquiry />} />
          <Route path="/property" element={<Property />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
        </Routes>
      </div>
    </div>
  );
}

export default function AppWithRouter() {
  return (
    <Router>
      <App />
    </Router>
  );
}
