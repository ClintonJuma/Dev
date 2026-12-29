function About() {
  return (
    <section id="about" className="content-section section-shell">
      <div className="section-heading">
        <p className="eyebrow">01 — About</p>
        <h2>Reliable IT operations.<br /><span>Thoughtful digital solutions.</span></h2>
      </div>
      <div className="about-grid">
        <p className="about-lead">
          I’m an ICT professional with a BSc in Information Science (Informatics Specialization)
          and practical experience supporting people, devices and business systems.
        </p>
        <div className="about-detail">
          <p>
            In my current ICT Officer role, I support day-to-day technology for more than
            30 staff, maintain an inventory of 50+ devices, troubleshoot connectivity and
            endpoint issues, and help keep systems, records and backups organised.
          </p>
          <p>
            Alongside IT operations, I work with Excel, SQL and Python for data analysis
            and build web applications using JavaScript, React, Python and Django.
            I enjoy solving practical problems, documenting the work and making systems
            easier for people to use.
          </p>
          <a className="text-link" href="#projects">See how I put these skills to work <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="about-tags" aria-label="Professional focus areas">
        <span>IT support &amp; operations</span><span>Networks &amp; systems</span><span>Data analysis</span><span>Web applications</span>
      </div>
    </section>
  );
}

export default About;
