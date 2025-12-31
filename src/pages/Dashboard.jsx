import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const Tile = ({ icon, label, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: "white",
      padding: "22px",
      textAlign: "center",
      borderRadius: "12px",
      cursor: "pointer",
      border: "1px solid #e5e7eb",
      userSelect: "none"
    }}
  >
    <div style={{ fontSize: "42px" }}>{icon}</div>
    <div
      style={{
        marginTop: "10px",
        fontSize: "15px",
        fontWeight: 500
      }}
    >
      {label}
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* HEADER (Top bar with Home + User menu) */}
      <Header
        username="Meghana"
        onLogout={() => {
          window.location.href = "/";
        }}
      />

      {/* DASHBOARD CONTENT */}
      <div style={{ padding: "34px 0" }}>
        <div className="container">
          <h2 style={{ fontSize: "22px" }}>
            Welcome to Your Patient Portal
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: "22px",
              marginTop: "26px"
            }}
          >
            <Tile
              icon="📅"
              label="Schedule Appointment"
              onClick={() => navigate("/schedule")}
            />

            <Tile
              icon="✉️"
              label="Messages"
              onClick={() => navigate("/messages")}
            />

            <Tile icon="🧪" label="Labs" onClick={() => navigate("/labs")} />
            <Tile icon="💊" label="Medications" onClick={() => {}} />
            <Tile icon="💳" label="Billing" onClick={() => {}} />
            <Tile icon="📄" label="Documents" onClick={() => {}} />
            <Tile icon="❤️" label="Wellness" onClick={() => {}} />
            <Tile icon="📈" label="Reports" onClick={() => {}} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
