import profile from "../assets/images/profile.jpg";

function Hero() {
  return (
    <section id="home" className="hero-section section-shell">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> ICT professional · Nairobi, Kenya</p>
          <h1>Clinton Nyamora <span>Juma.</span></h1>
          <p className="hero-role">ICT Officer | IT Support &amp; Infrastructure</p>
          <p className="hero-intro">
            I keep workplace technology reliable through hands-on user support,
            systems administration, network troubleshooting and practical IT operations.
            I also build data-driven tools and web applications.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore selected work <span aria-hidden="true">↗</span></a>
            <a className="button button-secondary" href="#contact">Get in touch</a>
          </div>
          <div className="hero-proof" aria-label="Professional highlights">
            <div><strong>30+</strong><span>staff supported</span></div>
            <div><strong>50+</strong><span>IT assets tracked</span></div>
            <div><strong>97k+</strong><span>rows analysed</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame">
            <img src={profile} alt="Portrait of Clinton Nyamora Juma" width="440" height="520" fetchPriority="high" />
          </div>
          <div className="hero-caption">
            <span className="caption-mark" aria-hidden="true">CJ</span>
            <div><strong>Technology that works.</strong><span>Support · Infrastructure · Solutions</span></div>
          </div>
          <span className="visual-orbit orbit-one" aria-hidden="true" />
          <span className="visual-orbit orbit-two" aria-hidden="true" />
        </div>
      </div>
      <div className="hero-bottomline"><span>01 / 05</span><span>Practical technology. Reliable operations.</span><a href="#about">Scroll to explore ↓</a></div>
    </section>
  );
}

export default Hero;
