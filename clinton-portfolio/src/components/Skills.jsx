const skillGroups = [
  {
    number: "01",
    title: "ICT Support & Systems Administration",
    intro: "Keeping users, devices and workplace systems productive.",
    skills: ["End-user support & helpdesk", "Hardware and software troubleshooting", "Windows & Linux fundamentals", "User accounts and access support", "Active Directory fundamentals", "Endpoint protection and updates", "IT asset management", "Backups, SOPs and documentation"]
  },
  {
    number: "02",
    title: "Networking",
    intro: "Supporting dependable wired and wireless connectivity.",
    skills: ["TCP/IP and IPv4 subnetting", "LAN, WAN and Wi-Fi", "Routers and switches", "DNS and DHCP fundamentals", "Network troubleshooting", "Ethernet cabling", "Network security fundamentals"]
  },
  {
    number: "03",
    title: "Data Analytics",
    intro: "Turning raw information into clear, useful findings.",
    skills: ["Microsoft Excel and dashboards", "SQL and PostgreSQL", "Python: Pandas and NumPy", "Data cleaning and validation", "Exploratory data analysis", "Statistics and visualisation", "Jupyter Notebook", "Scikit-learn fundamentals"]
  },
  {
    number: "04",
    title: "Web & Systems Development",
    intro: "Building and connecting practical web applications.",
    skills: ["HTML, CSS and JavaScript", "React and Vite", "Python and Django", "Django REST Framework", "Node.js and REST APIs", "PostgreSQL and MySQL", "Git and GitHub", "Render, Neon and Vercel"]
  }
];

function Skills() {
  return (
    <section id="skills" className="content-section skills-section">
      <div className="section-shell">
        <div className="section-heading section-heading-row">
          <div><p className="eyebrow">02 — Capabilities</p><h2>Technical <span>competencies.</span></h2></div>
          <p className="section-aside">Four connected areas of practical work, supported by ongoing technical learning.</p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-panel" key={group.number}>
              <div className="skill-panel-top"><span>{group.number}</span><span className="skill-arrow" aria-hidden="true">↗</span></div>
              <h3>{group.title}</h3>
              <p>{group.intro}</p>
              <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
