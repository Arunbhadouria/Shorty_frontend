import { Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Overview from "./pages/Overview";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  const { token } = useAuth();
  const location = useLocation();

  const isPublicHeader = ["/", "/login", "/signup"].includes(location.pathname);

  return (
    <>
      {isPublicHeader ? <Navbar /> : <Sidebar />}

      <div className={!isPublicHeader && token ? "pl-64" : ""}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/overview" element={<ProtectedRoute><Overview /></ProtectedRoute>} />
          <Route path="/analytics/:id" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        </Routes>
      </div>
    </>
  );
}

export default App;