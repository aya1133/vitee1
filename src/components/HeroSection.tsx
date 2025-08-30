

import { CiSearch } from "react-icons/ci";
import Container from "./Container";

export default function HeroSection() {
  return (
    <Container>
    <div className="hero-section">
      <div className="day">Day 1384</div>

      <div className="hero-content">
        <h1 className="herotext1">Free UI resources for everyone</h1>
        <p className="herotext2">
          The largest database of 100% free UI components and designs<br /> available
          in the formats popular by UI designers.
        </p>
        <div className="hero-serach">
          <select  className="search free" name="Free desgin" id="select">
            <option  className="free" value="free design">Free Design</option>
          </select>
          <button className="search">
            <CiSearch className="icon" />
          </button>
          <input className="hero-input search" type="text" placeholder="Search" />
        </div>
      </div>
    </div>
    </Container>
  );
}
