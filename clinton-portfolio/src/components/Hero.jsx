import profile from "../assets/images/profile.jpg";
import "../styles/Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="hero-greeting">ICT SUPPORT · INFRASTRUCTURE · DATA</p>
            <h1>Clinton Nyamora Juma</h1>
            <h2>ICT Officer | IT Support & Systems Administration | Networking</h2>
            <p>
              I support reliable business technology through user support,
              systems administration and network troubleshooting. I also use
              Excel, SQL and Python to analyse data and build practical web applications.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary hero-btn">View Projects</a>
              <a href="#contact" className="btn btn-outline-light hero-btn">Contact Me</a>
            </div>
          </div>
          <div className="col-md-6 text-center">
            <img src={profile} alt="Portrait of Clinton Nyamora Juma" className="img-fluid rounded-circle shadow-lg" width="380" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
