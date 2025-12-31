const DashboardCard = ({ title, icon, onClick }) => {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff",
        padding: "22px",
        width: "190px",
        borderRadius: "14px",
        textAlign: "center",
        cursor: "pointer",
        boxShadow: "0 6px 16px rgba(0,0,0,0.10)",
        userSelect: "none"
      }}
    >
      <div style={{ fontSize: "44px" }}>{icon}</div>
      <div style={{ marginTop: "12px", fontSize: "16px", fontWeight: 600 }}>
        {title}
      </div>
    </div>
  );
};

export default DashboardCard;
