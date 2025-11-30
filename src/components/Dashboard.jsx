import React from "react";
import LinearProgress from "@mui/material/LinearProgress";
import Chip from "@mui/material/Chip";

export const Dashboard = () => {
  return (
    <div style={{ padding: "20px", width: "100%", height: "100%", overflowY: "auto" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        Dashboard
      </h2>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          marginBottom: "20px",
        }}
      >
        <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "10px" }}>
          Course Progress
        </h3>
        <LinearProgress variant="determinate" value={60} />
        <p style={{ marginTop: "10px" }}>60% completed</p>
      </div>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        <h3 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "15px" }}>
          Topics
        </h3>
        <Chip label="HTML" color="primary" style={{ marginRight: "10px" }} />
        <Chip label="CSS" color="success" style={{ marginRight: "10px" }} />
        <Chip label="JavaScript" color="warning" />
      </div>
    </div>
  );
};
