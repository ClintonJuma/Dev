import "../styles/Skills.css";
import { FaLaptopCode, FaServer, FaDatabase, FaTools } from "../icons/icons";

const skillGroups = [
  {
    title: "ICT Support & Systems Administration",
    icon: FaLaptopCode,
    areas: [
      { label: "End-user support", skills: ["First-line user support", "Incident logging & escalation", "User guidance & technical documentation", "Remote & desk-side troubleshooting"] },
      { label: "Hardware & software", skills: ["PC, laptop & peripheral diagnostics", "Hardware installation & replacement", "Application installation & configuration", "Printers and shared devices", "Preventive maintenance & asset management"] },
      { label: "Operating systems", skills: ["Windows installation & configuration", "Windows user, file & system management", "Linux fundamentals & command line", "Drivers, updates & software patching"] },
      { label: "IT operations", skills: ["Backup & recovery fundamentals", "Antivirus & endpoint protection", "Account and access support", "IT inventory and asset registers", "Service records & knowledge-base documentation"] }
    ]
  },
  {
    title: "Networking & Security Fundamentals",
    icon: FaServer,
    areas: [
      { label: "Networking fundamentals", skills: ["TCP/IP & OSI models", "IPv4 addressing & subnetting", "LAN, WAN & WLAN concepts", "Network devices & topologies", "Ethernet standards & cabling"] },
      { label: "Configuration & troubleshooting", skills: ["Router and wireless access-point setup", "Switching and routing fundamentals", "DHCP, DNS & gateway concepts", "Connectivity and IP troubleshooting", "Ethernet cabling and connectivity troubleshooting", "Wi-Fi configuration & fault diagnosis"] },
      { label: "Security & operations", skills: ["Network security fundamentals", "Firewall and access-control fundamentals", "Antivirus & endpoint protection", "System updates and vulnerability awareness", "Secure configuration practices", "Network documentation & support"] }
    ]
  },
  {
    title: "Data Analytics & Data Science",
    icon: FaDatabase,
    areas: [
      { label: "Data handling", skills: ["Data entry & collection", "Data sourcing and preparation", "Data cleaning & transformation", "Data validation & quality checks", "Data organisation & management"] },
      { label: "Analysis & statistics", skills: ["Exploratory data analysis (EDA)", "Descriptive & inferential statistics", "Trend, pattern & variance analysis", "Correlation & hypothesis testing fundamentals", "SQL querying & relational data"] },
      { label: "Programming & modelling", skills: ["Python for data analysis", "Pandas & NumPy", "Regression & classification", "Machine learning fundamentals", "Feature preparation & model evaluation", "Jupyter Notebook workflows"] },
      { label: "Visualisation & delivery", skills: ["Microsoft Excel & PivotTables", "Matplotlib visualisation", "KPI design & performance reporting", "Analytical storytelling & recommendations", "Reproducible analysis & reporting"] }
    ]
  },
  {
    title: "Web & Systems Development",
    icon: FaTools,
    areas: [
      { label: "Frontend development", skills: ["HTML5 & CSS3", "JavaScript", "Responsive user interfaces", "React component development", "UI implementation & usability"] },
      { label: "Backend & APIs", skills: ["Python & Django", "Django REST Framework", "REST API design & integration", "Authentication fundamentals", "Application logic & validation"] },
      { label: "Databases & systems", skills: ["PostgreSQL & MySQL", "Relational database design", "SQL queries & data modelling", "CRUD operations", "Digital records & document management systems"] },
      { label: "Development & deployment", skills: ["Git & GitHub version control", "Debugging & testing fundamentals", "Environment and dependency configuration", "Deployment with Render & Vercel", "Cloudinary media integration", "Application maintenance & documentation"] }
    ]
  }
];

function Skills() {
  return (
    <section id="skills" className="container py-5" data-aos="zoom-in">
      <p className="section-subtitle text-center">TECHNICAL COMPETENCIES</p>
      <h2 className="section-title text-center mb-3">Skills across technology and data</h2>
      <p className="skills-intro text-center mb-5">
        Practical capabilities built through academic study, professional support work,
        technical projects and industry certifications.
      </p>
      <div className="row g-4">
        {skillGroups.map(({ title, icon: Icon, areas }, index) => (
          <div className="col-md-6" key={title} data-aos="fade-up" data-aos-delay={index * 80}>
            <article className="skill-card h-100">
              <div className="skill-card-heading">
                <span className="skill-icon-wrap"><Icon className="skill-icon" /></span>
                <h3>{title}</h3>
              </div>
              <div className="skill-areas">
                {areas.map((area) => (
                  <div className="skill-area" key={area.label}>
                    <h4>{area.label}</h4>
                    <div className="skills-container">
                      {area.skills.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
