
import React from "react";

export default function Hero({ title, description }) {
  return (
    <div
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/images/tennis.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "600px",
        padding: "90px 60px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        textAlign: "left",
        color: "white",
      }}
    >
      <h1
        style={{
            width:"30%",
          fontSize: "98px",
          marginBottom: "15px",
        }}
      >
        {title}
      </h1>

      <p
        style={{
          fontSize: "28px",
          width:"29%",
          marginBottom: "25px",
        }}
      >
        {description}
      </p>

      <button
        style={{
          backgroundColor: "#14a027",
          color: "black",
          padding: "14px 80px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "19px",
          fontWeight: "bold",
        }}
      >
        Join Now
      </button>
    </div>
  );
}
