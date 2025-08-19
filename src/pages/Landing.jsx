import { Link } from "react-router-dom";
import landingImg from "../assets/Landing.avif";
import "./Landing.css";

function Landing() {
  return (
    <div className="landing-container" style={{ backgroundImage: `url(${landingImg})` }}>
      <div className="landing-overlay">
        <h1>Welcome to MyApp 🚀</h1>
        <p>A simple multi-page React app with routing & API fetch.</p>
        <div>
          <Link to="/home" className="btn btn-primary me-3">Enter App</Link>
          <Link to="/about" className="btn btn-outline-light">Learn More</Link>
        </div>
      </div>
    </div>
  );
}
export default Landing;
