import "../styles/Skills.css";
import { FaLaptopCode, FaServer, FaTools, FaDatabase } from "../icons/icons";

const skillGroups = [
  {
    title: "ICT Support & Systems Administration",
    icon: FaLaptopCode,
    skills: ["First-line user support", "Hardware & software diagnostics", "Desktop and peripheral support", "Windows installation & configuration", "Linux fundamentals", "Application installation", "Preventive maintenance", "IT asset documentation", "User guidance & issue escalation"]
  },
  {
    title: "Networking & Security",
    icon: FaServer,
    skills: ["TCP/IP fundamentals", "LAN/WAN fundamentals", "IP and connectivity troubleshooting", "Wi-Fi troubleshooting", "Wireless router configuration", "Ethernet cable testing & repair", "Antivirus installation & updates", "Software patching", "Endpoint security fundamentals"]
  },
  {
    title: "Data Analysis & Information Management",
    icon: FaDatabase,
    skills: ["SQL", "Microsoft Excel", "Python", "Pandas & NumPy", "Data cleaning & validation", "Exploratory data analysis", "Matplotlib", "Tableau", "Reporting & visualisation", "Digital records organisation"]
  },
  {
    title: "Web & Systems Development",
    icon: FaTools,
    skills: ["HTML5 & CSS3", "JavaScript", "React", "Python & Django", "Django REST Framework", "REST API integration", "PostgreSQL & MySQL", "Git & GitHub", "Application deployment (Render & Vercel)", "Database-backed applications"]
  }
];

function Skills() {
  return (
    <section id="skills" className="container py-5" data-aos="zoom-in">
      <p className="section-subtitle text-center">TECHNICAL COMPETENCIES</p>
      <h2 className="section-title text-center mb-5">Skills for dependable ICT operations</h2>
      <div className="row g-4">
        {skillGroups.map(({ title, icon: Icon, skills }, index) => (
          <div className="col-md-6" key={title} data-aos="fade-up" data-aos-delay={index * 100}>
            <div className="skill-card h-100">
              <h3><Icon className="skill-icon" />{title}</h3>
              <div className="skills-container">
                {skills.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4">
        Additional foundations: directory services and centralised user management,
        DNS/DHCP, VPNs and proxies, cloud concepts, cybersecurity awareness and
        service-management practices. These are presented as foundational knowledge,
        not as claims of production administration experience.
      </p>
    </section>
  );
}

export default Skills;
