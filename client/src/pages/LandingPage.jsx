import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/app");
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Redirecting... */}
    </div>
  );
};

export default LandingPage;
