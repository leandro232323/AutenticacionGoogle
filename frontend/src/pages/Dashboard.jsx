import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const containerStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh",
  width: "100%",
  background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  fontFamily: "Arial, sans-serif",
  padding: "20px",
  boxSizing: "border-box",
};

const profileCardStyle = {
  width: "100%",
  maxWidth: "460px",
  padding: "40px 30px",
  borderRadius: "20px",
  backgroundColor: "rgba(255, 255, 255, 0.12)",
  boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
  textAlign: "center",
  color: "#fff",
  backdropFilter: "blur(12px)",
  boxSizing: "border-box",
};

const titleStyle = {
  margin: "0 0 10px",
  color: "#fff",
  fontSize: "34px",
  fontWeight: "700",
  lineHeight: "1.15",
  letterSpacing: "0",
  wordBreak: "break-word",
};

const subtitleStyle = {
  color: "#dbe4ea",
  fontSize: "18px",
  marginBottom: "28px",
};

const imageStyle = {
  borderRadius: "50%",
  width: "110px",
  height: "110px",
  objectFit: "cover",
  margin: "10px 0 24px",
  border: "3px solid #4285F4",
  backgroundColor: "rgba(255, 255, 255, 0.08)",
};

const emailStyle = {
  margin: "0 0 10px",
  color: "#fff",
  fontSize: "18px",
  fontWeight: "600",
  wordBreak: "break-word",
};

const idStyle = {
  color: "#bfc9cf",
  fontSize: "13px",
  wordBreak: "break-word",
};

const loadingStyle = {
  margin: 0,
  color: "#e5e7eb",
  fontSize: "22px",
  fontWeight: "600",
};

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api
      .get("/auth/user")
      .then((res) => setUser(res.data))
      .catch(() => setUser(null));
  }, []);

  if (!user) {
    return (
      <div style={containerStyle}>
        <div style={profileCardStyle}>
          <h2 style={loadingStyle}>Cargando datos de sesión...</h2>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={profileCardStyle}>
        <h1 style={titleStyle}>Hola, {user.displayName}</h1>
        <p style={subtitleStyle}>¡Autenticación exitosa con Google!</p>

        <img
          src={user.photos?.[0]?.value}
          alt="Foto de perfil"
          style={imageStyle}
        />

        <p style={emailStyle}>{user.emails?.[0]?.value}</p>

        <p style={idStyle}>ID de sesión: {user.id}</p>
      </div>
    </div>
  );
};

export default Dashboard;