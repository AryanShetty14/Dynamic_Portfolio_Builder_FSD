import React from "react";

const Navbar = () => {
  return (
    <header
      style={{
        background: "linear-gradient(to right, #0f172a, #1e3a8a)",
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 10,
        boxShadow: "0 4px 30px rgba(0,0,0,0.3)"
      }}
    >
     
      <img
        src="https://cdn-icons-png.flaticon.com/512/5968/5968732.png
"
        alt="logo"
        style={{
          width: 38,
          height: 38,
          borderRadius: "8px",
        }}
      />

      
      <h1
        style={{
          fontSize: "26px",
          fontWeight: "700",
          background: "linear-gradient(90deg, #ffffff, #c7d2fe)",
          WebkitBackgroundClip: "text",
          color: "transparent",
          letterSpacing: "1px",
          margin: 0,
        }}
      >
        Portfolio Builder
      </h1>
    </header>
  );
};

export default Navbar;
