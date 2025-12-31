const Tile = ({ icon, label }) => {
  return (
    <div style={{ textAlign: "center", cursor: "pointer" }}>
      <div style={{ fontSize: "48px", color: "#6aa0d8" }}>{icon}</div>
      <div style={{ marginTop: "10px" }}>{label}</div>
    </div>
  );
};

export default Tile;
