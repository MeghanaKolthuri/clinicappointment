import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Header = ({ username = "User", onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const firstLetter = username.charAt(0).toUpperCase();

  const showHome = location.pathname !== "/dashboard";

  return (
    <div
      style={{
        height: "60px",
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        position: "sticky",
        top: 0,
        zIndex: 10
      }}
    >
      {/* LEFT: HOME BUTTON */}
      <div>
        {showHome && (
          <button
            className="secondary"
            onClick={() => navigate("/dashboard")}
          >
            🏠 Home
          </button>
        )}
      </div>

      {/* RIGHT: USER ICON */}
      <div style={{ position: "relative" }}>
        <div
          onClick={() => setOpen(!open)}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "#1976d2",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
            cursor: "pointer",
            userSelect: "none"
          }}
        >
          {firstLetter}
        </div>

        {/* DROPDOWN */}
        {open && (
          <div
            style={{
              position: "absolute",
              right: 0,
              top: "48px",
              background: "#ffffff",
              border: "1px solid #e5e7eb",
              borderRadius: "10px",
              width: "220px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.15)"
            }}
          >
            <div style={itemStyle}>👤 Personal Information</div>
            <div style={itemStyle}>⚙️ Account Settings</div>
            <div style={itemStyle}>🌐 Change Language</div>

            <div
              style={{
                ...itemStyle,
                borderTop: "1px solid #e5e7eb",
                color: "#b91c1c"
              }}
              onClick={onLogout}
            >
              🚪 Logout
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const itemStyle = {
  padding: "12px 16px",
  fontSize: "14px",
  cursor: "pointer"
};

export default Header;
