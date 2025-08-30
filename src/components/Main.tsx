import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import logo4 from "../assets/logo4.png";
import logo5 from "../assets/logo5.png";
import grop1 from "../assets/Group1.png";
import grop2 from "../assets/Group2.png";
import grop3 from "../assets/Group3.png";
import mask from "../assets/mask.png";
import { useState } from "react";
import { FaHandsPraying } from "react-icons/fa6";
import { FaCode } from "react-icons/fa";
import Container from "./Container";

export default function Main() {
const [activeTab, setActiveTab] = useState("latest");
const [active2, setActive2] = useState("free All");
const [activeLogo, setActiveLogo] = useState(2);
  return (
 
      <div className="main">
           <Container>
        <nav>
           <div className="nav1">
      <div
        className={activeTab === "latest" ? "ring" : ""}
        onClick={() => setActiveTab("latest")}
      >
        <span>Latest</span>
      </div>
      <div
        className={activeTab === "popular" ? "ring" : ""}
        onClick={() => setActiveTab("popular")}
      >
        <span>Popular</span>
      </div>
    </div>
          <ul className="nav-links2">
            <li>
              <button   className={`btn-link2 ${active2 === "free All" ? "all" : ""}`}
                onClick={() => setActive2("all")}>All</button>
            </li>
            <li>
              <button    className={`btn-link2 ${active2 === "web" ? "all" : ""}`}
                onClick={() => setActive2("web")}>Web</button>
            </li>
            <li>
              <button  className={`btn-link2 ${active2 === "mobile" ? "all" : ""}`}
                onClick={() => setActive2("mobile")}>Mobile</button>
            </li>
            <li>
              <button  className={`btn-link2 ${active2 === "UI kit" ? "all" : ""}`}
                onClick={() => setActive2("UI kit")}>UI Kit</button>
            </li>
            <li>
              <button  className={`btn-link2 ${active2 === "coded" ? "all" : ""}`}
                onClick={() => setActive2("coded")}>Coded</button>
            </li>
          </ul>

           <ul className="nav-logos">
      <div
        className={`nav-logo ${activeLogo === 1 ? "pink" : ""}`}
        onClick={() => setActiveLogo(1)}
      >
        <img src={logo1} alt="logo1" />
      </div>

      <div
        className={`nav-logo ${activeLogo === 2 ? "pink" : ""}`}
        onClick={() => setActiveLogo(2)}
      >
        <img src={logo2} alt="logo2" />
      </div>

      <div
        className={`nav-logo ${activeLogo === 3 ? "pink" : ""}`}
        onClick={() => setActiveLogo(3)}
      >
        <img src={logo3} alt="logo3" />
      </div>

      <div
        className={`nav-logo ${activeLogo === 4 ? "pink" : ""}`}
        onClick={() => setActiveLogo(4)}
      >
        <img src={logo4} alt="logo4" />
      </div>

      <div
        className={`nav-logo ${activeLogo === 5 ? "pink" : ""}`}
        onClick={() => setActiveLogo(5)}
      >
        <img src={logo5} alt="logo5" />
      </div>
    </ul>
        </nav>
        <div className="images">
          <div className="card">
            <img src={grop1} alt="card1" />
            <div className="footer">
              <div className="profile1">
            <img  className="profile" src={mask} alt="profile" />
            <h6><span className="by"> by</span> Jenny Molla </h6>
            </div>
            <div className="likes">
               <div className="icons"><FaCode /> </div>
            <p>25</p>
            <div className="icons"><FaHandsPraying /></div>
            <p>25</p>
            </div>
            </div>
            </div>
        <div className="card">
            <img src={grop2} alt="card1" />
            <div className="footer">
          <div className="profile1">
            <img  className="profile" src={mask} alt="profile" />
            <h6><span className="by"> by</span> Jenny Molla </h6>
            </div>
           <div className="likes">
               <div className="icons"><FaCode /> </div>
            <p>25</p>
            <div className="icons"><FaHandsPraying /></div>
            <p>25</p>
            </div>
            </div>
            </div>
        <div className="card">
            <img src={grop3} alt="card1" />
            <div className="footer">
            <div className="profile1">
            <img  className="profile" src={mask} alt="profile" />
            <h6><span className="by"> by</span> Jenny Molla </h6>
            </div>
           <div className="likes">
               <div className="icons"><FaCode /> </div>
            <p>25</p>
            <div className="icons"><FaHandsPraying /></div>
            <p>25</p>
            </div>
            </div>
            </div>
        </div>
          </Container>
      </div>
  
  );
}
