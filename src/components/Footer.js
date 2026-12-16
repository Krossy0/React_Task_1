import React from 'react'

export default function Footer({footerText}) {
  return (
    <div style={{backgroundColor: "#0e5f47",
      color: "white",
      padding: "5px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    height:"60px",
fontWeight: "bold"}}>{footerText}</div>
  )
}
