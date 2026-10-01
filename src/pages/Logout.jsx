import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";

function Logout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      logout();
    }
    // Redirect to login page after a brief delay
    const timer = setTimeout(() => {
      navigate("/Login");
    }, 1000);

    return () => clearTimeout(timer);
  }, [logout, navigate, user]);

  return (
    <div className="login-page-container">
      <div className="login-card" style={{ textAlign: "center", padding: "60px 40px" }}>
        <span className="login-logo-emoji" style={{ animation: "spin 2s linear infinite" }}>🔄</span>
        <h2 style={{ color: "#f8fafc", margin: "16px 0 8px" }}>Signing Out...</h2>
        <p style={{ color: "#94a3b8" }}>Securing your session and redirecting you to the Login page.</p>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Logout;
