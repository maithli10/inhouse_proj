export const AdminDashboard = () => {
  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Admin Dashboard</h1>

      <div style={{ display: "flex", gap: "20px" }}>

        <div style={{ background: "#222", padding: "20px", borderRadius: "10px" }}>
          <h3>Total Users</h3>
          <p>120</p>
        </div>

        <div style={{ background: "#333", padding: "20px", borderRadius: "10px" }}>
          <h3>Active Threats</h3>
          <p>8</p>
        </div>

        <div style={{ background: "#444", padding: "20px", borderRadius: "10px" }}>
          <h3>System Health</h3>
          <p>Good</p>
        </div>

      </div>
    </div>
  );
};