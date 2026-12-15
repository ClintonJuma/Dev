import profile from "../assets/images/profile.jpg";
import "../styles/Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="hero-greeting">ICT OPERATIONS • INFRASTRUCTURE • DATA</p>
            <h1>Clinton Nyamora Juma</h1>
            <h2>ICT Officer | Infrastructure &amp; Systems Support | Data Analytics &amp; Web Applications</h2>
            <p>
              I keep digital workplaces dependable through practical user support,
              infrastructure troubleshooting and business-focused technology solutions.
              I also turn data into useful insights and build web applications that improve
              everyday workflows.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary hero-btn">View Selected Projects</a>
              <a href="#about" className="btn btn-outline-light hero-btn">About Me</a>
              <a href="#contact" className="btn btn-outline-light hero-btn">Contact Me</a>
            </div>
          </div>
          <div className="col-md-6 text-center">
            <img src={profile} alt="Clinton Nyamora Juma" className="img-fluid rounded-circle shadow-lg" width="380" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
