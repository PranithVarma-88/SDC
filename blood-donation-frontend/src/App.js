import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import DonorRegistration from "./pages/DonorRegistration";
import BloodRequest from "./pages/BloodRequest";
import Dashboard from "./pages/Dashboard";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import Admin from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="chat-widget">
        <div className="head">Chat with us</div>
        <div className="body">
          <p>Hi There! How can I assist you today?</p>
          <div style={{display:'flex',gap:8,marginTop:8}}>
            <a className="btn-secondary" href="/signup">Sign Up</a>
            <a className="btn-primary" href="/signin">Sign In</a>
          </div>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donor" element={<ProtectedRoute><DonorRegistration /></ProtectedRoute>} />
        <Route path="/request" element={<ProtectedRoute><BloodRequest /></ProtectedRoute>} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute requiredRole={'admin'}><Admin /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
