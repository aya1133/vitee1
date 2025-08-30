
import { useState } from "react";
import logo from "../assets/logo.png";


import Container from "./Container";

export default function Navbar() {
   const [activeSection, setActiveSection] = useState("Free Designs");
  return (
    <header>
      <Container>
      <nav>
        <div className="logo">
          <img src={logo} alt="logo"></img>{" "}
        </div>
        <ul className="nav-links">
            <li>
              <button
                className={`btn-link ${activeSection === "Free Designs" ? "design" : ""}`}
                onClick={() => setActiveSection("Free Designs")}
              >
                Free Designs
              </button>
            </li>
            <li>
              <button
                className={`btn-link ${activeSection === "License" ? "design" : ""}`}
                onClick={() => setActiveSection("License")}
              >
                License
              </button>
            </li>
            <li>
              <button
                className={`btn-link ${activeSection === "Articals" ? "design" : ""}`}
                onClick={() => setActiveSection("Articals")}
              >
                Articals
              </button>
            </li>
            <li>
              <button
                className={`btn-link ${activeSection === "Contributors" ? "design" : ""}`}
                onClick={() => setActiveSection("Contributors")}
              >
                Contributors
              </button>
            </li>
            <li>
              <button
                className={`btn-link ${activeSection === "About" ? "design" : ""}`}
                onClick={() => setActiveSection("About")}
              >
                About
              </button>
            </li>
          </ul>
        <div className="auth-buttons">
          <button className="btn-link login">Login</button>
            <button className="btn-link signup">Sign Up</button>
          
        </div>
      </nav>
      </Container>
     
    </header>
  );
}
