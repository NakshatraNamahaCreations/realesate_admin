import React from "react";

function Dashboard() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center", // Center horizontally
        alignItems: "center", // Center vertically
        height: "100vh", // Full viewport height
        fontFamily: "Poppins, sans-serif",
        textAlign: "center",
        backgroundColor: "#f5f5f5", // Light background color for contrast
      }}
    >
      <div>
        <h1
          style={{
            fontSize: "40px",
            color: "#23408b",
            fontWeight: "bold",
            textTransform: "uppercase",
          }}
        >
          Hello, Welcome to Real Estate
        </h1>
        <p
          style={{
            fontSize: "20px",
            color: "#555",
            marginTop: "20px",
          }}
        >
          Discover the best properties, tailored just for you.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
