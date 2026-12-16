import React from "react";

export default function Navbar({ name,menu}) {
  return  <nav style={{
      backgroundColor: "#0e5f47",
      color: "white",
      padding: "5px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      
    }}>
      <h2 style={{fontSize:"30px",marginLeft:"30px"}}>🎾       {name}</h2>

      <ul style={{
        display: "flex",
        gap: "80px",
        listStyle: "none",
        fontSize:"30px",
        
      }}>
        {menu.map((item, index) => (
          <li style={{cursor:"pointer",marginRight:"30px"}} key={index}>{item}</li>
        ))}
      </ul>
    </nav>
  
}
