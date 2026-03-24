import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const CallbackPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");

    if (token) {
      // Store token in localStorage
      localStorage.setItem("token", token);

      // Decode token to get user info (simple JWT decode)
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        // Fetch full user info using the token
        fetch("http://localhost:5000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        })
          .then((res) => res.json())
          .then((userData) => {
            login(token, userData);

            // If user logged in with Google and hasn't set app password, redirect to setup
            if (userData.authProvider === "google" && !userData.googlePassword) {
              navigate("/setup-google-password");
            } else {
              navigate("/app");
            }
          })
          .catch((err) => {
            console.error("Failed to fetch user data:", err);
            navigate("/login");
          });
      } catch (error) {
        console.error("Invalid token:", error);
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  }, [searchParams, navigate, login]);

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#1a1a2e"
    }}>
      <div style={{
        textAlign: "center",
        color: "#00d9ff"
      }}>
        <h2>Completing your login...</h2>
        <p>Please wait while we verify your credentials.</p>
      </div>
    </div>
  );
};

export default CallbackPage;
