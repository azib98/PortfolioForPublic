import React from "react";
import "./Footer.css"; // optional if you want separate CSS

function Footer() {
  return (
    <footer className="footer text-center m-0">
      Azib Tanveer &copy; {new Date().getFullYear()}
    </footer>
  );
}

export default Footer;
