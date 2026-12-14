import profile from "../assets/images/profile.jpg";
import "../styles/Hero.css";

function Hero() {
  return (
    <section id="home">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <p>ICT OPERATIONS • END-USER SUPPORT • SYSTEMS</p>
            <h1>Clinton Nyamora Juma</h1>
            <h2>ICT Officer | Infrastructure Support | Systems & Applications</h2>
            <p>
              I keep digital workplaces dependable through practical user support,
              hardware and network troubleshooting, secure endpoint maintenance,
              and business-focused technology solutions. I also bring hands-on
              experience in data analysis and full-stack application development.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary hero-btn">View Selected Projects</a>
              <a href="/CV.pdf" download className="btn btn-primary hero-btn">Download ICT Officer CV</a>
              <a href="#contact" className="btn btn-outline-light hero-btn">Contact Me</a>
            </div>
          </div>
          <div className="col-md-6 text-center">
            <img src={profile} alt="Clinton Nyamora Juma" className="img-fluid rounded-circle shadow-lg border border-4 border-primary" width="380" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
