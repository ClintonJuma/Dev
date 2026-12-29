import "../styles/Experience.css";

const roles = [
  {
    role: "ICT Officer",
    organisation: "Yarrow Company Limited",
    period: "Nov 2024 – Present",
    points: [
      "Provide ICT support to 30+ staff and management across user, hardware, software and connectivity issues.",
      "Maintain an asset register covering 50+ computers, printers, networking devices and mobile devices.",
      "Troubleshoot LAN, Wi-Fi, routers and Ethernet; support user accounts, endpoint protection, updates and backups.",
      "Prepare weekly ICT reports, user guidance and SOPs; contribute to technology procurement."
    ]
  },
  {
    role: "Data Analyst",
    organisation: "Upwork · Freelance",
    period: "Jun 2024 – Nov 2024",
    points: [
      "Delivered 20+ Excel analysis projects for approximately 11 clients across 30 datasets.",
      "Analysed datasets of up to 97,000+ rows and produced 30+ reports with quality checks before delivery."
    ]
  },
  {
    role: "Data Annotator",
    organisation: "CloudFactory",
    period: "Dec 2023 – May 2024",
    points: [
      "Annotated and reviewed data against project guidelines, following defined quality and consistency requirements."
    ]
  },
  {
    role: "ICT Intern – End User Technical Support",
    organisation: "University of Nairobi · ICT Department",
    period: "Jul 2023 – Nov 2023",
    points: [
      "Supported staff and students with desktop, printer, router and end-user technical issues.",
      "Assisted with 20+ desktop repairs, 10+ routers, 15+ printers and 50+ Active Directory accounts."
    ]
  }
];

function Experience() {
  return (
    <section id="experience" className="container py-5">
      <p className="section-subtitle text-center">PROFESSIONAL EXPERIENCE</p>
      <h2 className="section-title text-center mb-5">Work Experience</h2>
      <div className="experience-list">
        {roles.map((item) => (
          <article className="experience-card" key={item.role + item.organisation}>
            <div className="experience-heading">
              <div>
                <h3>{item.role}</h3>
                <p className="experience-organisation">{item.organisation}</p>
              </div>
              <span className="experience-period">{item.period}</span>
            </div>
            <ul>
              {item.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
