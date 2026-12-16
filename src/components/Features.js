import React from "react";

export default function Features({ features }) {
  return (
    <section
      style={{
        padding: "70px 100px",
        textAlign: "center",
        backgroundColor: "#f5f7f5",
      }}
    >
      <h2 style={{ fontSize: "32px", color: "#173E32" }}>
        Why Choose Our Club?
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginTop: "40px",
        }}
      >
        {features.map((item, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "10px",
              flex: 1,
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <h3 style={{ color: "#173E32", fontSize: "22px" }}>{item.title}</h3>

            <p style={{ color: "#666", lineHeight: "1.6" }}>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
