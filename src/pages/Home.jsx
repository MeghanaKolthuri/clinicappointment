import { useNavigate } from "react-router-dom";
import DashboardCard from "../components/DashboardCard";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ margin: 0, fontSize: "30px" }}>Welcome 👋</h1>
        <p style={{ marginTop: "8px", color: "#475569" }}>
          Choose an option below
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "18px",
            marginTop: "22px"
          }}
        >
          <DashboardCard
            title="Schedule Appointment"
            icon="📅"
            onClick={() => navigate("/book")}
          />
          <DashboardCard title="Messages" icon="✉️" onClick={() => {}} />
          <DashboardCard title="Visits" icon="🏥" onClick={() => {}} />
          <DashboardCard title="Test Results" icon="🧪" onClick={() => {}} />
          <DashboardCard title="Medications" icon="💊" onClick={() => {}} />
          <DashboardCard title="Billing" icon="💳" onClick={() => {}} />
        </div>
      </div>
    </div>
  );
};

export default Home;
