import "../styles/Skills.css";
import { FaLaptopCode, FaServer, FaDatabase, FaTools } from "../icons/icons";

const skillGroups = [
  {
    title: "ICT Support & Systems Administration",
    icon: FaLaptopCode,
    skills: [
      "End-user support",
      "Windows & Linux",
      "Hardware & software troubleshooting",
      "User accounts & access support",
      "Active Directory fundamentals",
      "Endpoint protection & backups",
      "IT assets & documentation"
    ]
  },
  {
    title: "Networking & Security",
    icon: FaServer,
    skills: [
      "TCP/IP & IPv4 subnetting",
      "LAN, WAN & Wi-Fi",
      "Routers & switches",
      "DNS & DHCP",
      "Network troubleshooting",
      "Network security fundamentals",
      "Ethernet cabling"
    ]
  },
  {
    title: "Data Analytics & Data Science",
    icon: FaDatabase,
    skills: [
      "Microsoft Excel & dashboards",
      "SQL & PostgreSQL",
      "Python: Pandas & NumPy",
      "Data cleaning & validation",
      "Exploratory data analysis",
      "Statistics & visualisation",
      "Scikit-learn fundamentals",
      "Jupyter Notebook"
    ]
  },
  {
    title: "Web & Systems Development",
    icon: FaTools,
    skills: [
      "HTML, CSS & JavaScript",
      "React",
      "Python & Django",
      "Django REST Framework",
      "REST APIs",
      "PostgreSQL & MySQL",
      "Git & GitHub",
      "Render & Vercel"
    ]
  }
];

function Skills() {
  return (
    <section id="skills" className="container py-5">
      <p className="section-subtitle text-center">TECHNICAL COMPETENCIES</p>
      <h2 className="section-title text-center mb-5">Technical Skills</h2>
      <div className="row g-4">
        {skillGroups.map(({ title, icon: Icon, skills }, index) => (
          <div className="col-md-6" key={title} data-aos="fade-up" data-aos-delay={index * 70}>
            <article className="skill-card h-100">
              <div className="skill-card-heading">
                <span className="skill-icon-wrap"><Icon className="skill-icon" aria-hidden="true" /></span>
                <h3>{title}</h3>
              </div>
              <ul className="skill-list">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
