import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Projects.css";
import { FaGithub, FaExternalLinkAlt } from "../icons/icons";

const rawProjects = "https://raw.githubusercontent.com/ClintonJuma/Dev/main/portfolio-backend/media/projects";

const spreadsheetProjects = [
  {
    key: "flipkart-sales",
    title: "Flipkart Sales Analysis & Interactive Dashboard",
    category: "Excel Dashboard | Retail Analytics",
    image: `${rawProjects}/flipsales_dashboard.png`,
    workbook: `${rawProjects}/FLIPKART%20SALES%20ANALYSIS.xlsx`,
    description: "Interactive sales dashboard tracking $75.21M in revenue across 1,000 orders (3,097 units) to uncover top-performing categories and monthly sales trends.",
    highlights: [
      "Dynamic KPI tracking for revenue, order volume, and product performance",
      "Interactive slicers for instant filtering by category, year, and month"
    ],
    technologies: ["Microsoft Excel", "Pivot Tables", "Pivot Charts", "Slicers"]
  },
  {
    key: "cybersecurity-threats",
    title: "Global Cybersecurity Threats Analysis Dashboard",
    category: "Excel Dashboard | Cybersecurity Analytics",
    image: `${rawProjects}/cyber_sec_dashboard.png`,
    workbook: `${rawProjects}/Global_Cybersecurity_Threats_dashboard.xlsx`,
    description: "Executive threat-intelligence dashboard analyzing $24.8B in reported losses and 250M+ affected users across 10 countries to identify high-risk attack vectors.",
    highlights: [
      "Breakdown of DDoS, phishing, ransomware, SQL injection, and MitM trends",
      "Country- and year-level filtering comparing financial loss against resolution time (17,289 hrs)"
    ],
    technologies: ["Microsoft Excel", "Data Visualization", "KPI Modeling", "Slicers"]
  }
];

const featuredProjects = {
  8: {
    title: "Tourism Website & Digital Customer Experience",
    description: "A tourism business needs a clear, accessible online presence to present its offering. I built a responsive website using React and Bootstrap, applying JavaScript, HTML and CSS to structure and present the experience. The project demonstrates practical frontend delivery; a verified business conversion or traffic metric is not currently available."
  },
  9: {
    title: "Cybersecurity Incident Data Analysis",
    description: "Cybersecurity datasets can be difficult to interpret without preparation and analysis. I cleaned, explored and visualised cyber-attack data with Python, Pandas, NumPy and Excel, and experimented with machine-learning methods to examine patterns. The notebook demonstrates an analytical workflow; it does not represent a deployed security-monitoring system."
  },
  5: {
    title: "Retail Operations Data Analysis & Prediction",
    description: "Raw retail transaction data requires cleaning and exploration before it can support useful analysis. I prepared an online-retail dataset, examined distributions and correlations, visualised findings and trained predictive models using Python, Pandas, NumPy and Matplotlib. The work demonstrates a reproducible analysis workflow; a validated business-performance uplift has not been measured."
  },
  7: {
    title: "Media Catalogue Data Exploration",
    description: "Large content catalogues contain patterns that are easier to understand through structured analysis. I cleaned and explored a Netflix dataset and used Python, Pandas, NumPy and Matplotlib to visualise its characteristics. This is an exploratory analysis project rather than a production reporting platform."
  }
};

// Keep the analytical notebooks together, then place the development project last.
const analysisPriority = [9, 5, 7];
const developmentPriority = [8];

function ProjectCard({ project, copy, index }) {
  const technologies = (project.technologies || "")
    .split(",")
    .map((tech) => tech.trim())
    .filter(Boolean);

  return (
    <div className="col-md-6 col-lg-6 mb-4" key={project.id} data-aos="zoom-in" data-aos-delay={index * 100}>
      <div className="project-card h-100">
        <img src={project.image || "/default-project.png"} alt={copy.title} className="project-image" loading="lazy" />
        <div className="project-content">
          <h4>{copy.title}</h4>
          <p className="project-category">{project.category}</p>
          <p className="project-description">{copy.description}</p>
          <div className="project-tech">
            {technologies.map((tech) => <span key={tech} className="project-chip">{tech}</span>)}
          </div>
          <div className="project-buttons mt-auto">
            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-primary hero-btn"><FaGithub className="button-icon" /> {Number(project.id) === 9 || Number(project.id) === 5 || Number(project.id) === 7 ? "View Analysis" : "Source Code"}</a>}
            {project.demo && project.demo !== project.github && <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-outline-light hero-btn"><FaExternalLinkAlt className="button-icon" /> Live Demo</a>}
          </div>
        </div>
      </div>
    </div>
  );
}

function SpreadsheetCard({ project, index }) {
  return (
    <div className="col-md-6 mb-4" key={project.key} data-aos="zoom-in" data-aos-delay={index * 100}>
      <article className="project-card spreadsheet-project-card h-100">
        <a href={project.image} target="_blank" rel="noreferrer" className="spreadsheet-preview-link" aria-label={`Open full dashboard preview: ${project.title}`}>
          <img src={project.image} alt={`${project.title} dashboard screenshot`} className="project-image spreadsheet-project-image" loading="lazy" />
        </a>
        <div className="project-content">
          <h4>{project.title}</h4>
          <p className="project-category">{project.category}</p>
          <p className="project-description">{project.description}</p>
          <div className="spreadsheet-highlights">
            <h5>Dashboard highlights</h5>
            <ul>
              {project.highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="project-tech">
            {project.technologies.map((tech) => <span key={tech} className="project-chip">{tech}</span>)}
          </div>
          <div className="project-buttons mt-auto spreadsheet-project-buttons">
            <a href={project.workbook} download className="btn btn-primary hero-btn">Download Excel Workbook</a>
          </div>
          <p className="spreadsheet-note">The download contains the original Excel workbook. Open it in Excel to interact with the workbook and dashboard filters.</p>
        </div>
      </article>
    </div>
  );
}

function ProjectGroup({ title, subtitle, projects, startIndex = 0 }) {
  if (!projects.length) return null;
  return (
    <div className="project-group">
      <div className="project-group-heading">
        <p className="section-subtitle text-center">{subtitle}</p>
        <h3 className="text-center">{title}</h3>
      </div>
      <div className="row g-4">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} copy={featuredProjects[Number(project.id)]} index={startIndex + index} />
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const [projectsData, setProjectsData] = useState([]);

  useEffect(() => {
    axios.get("https://clinton-portfolio-backend.onrender.com/api/projects/")
      .then((response) => setProjectsData(Array.isArray(response.data) ? response.data : []))
      .catch((error) => console.error("Error fetching projects:", error));
  }, []);

  const getOrderedProjects = (ids) => ids
    .map((id) => projectsData.find((project) => Number(project.id) === id))
    .filter((project) => project && featuredProjects[Number(project.id)]);

  return (
    <section id="projects" className="container py-5">
      <p className="section-subtitle text-center">SELECTED TECHNICAL WORK</p>
      <h2 className="section-title text-center mb-3">Projects demonstrating practical ICT capabilities</h2>
      <p className="text-center mb-5">
        A selection of practical work across spreadsheet analytics, Python-based data analysis
        and software development.
      </p>

      <div className="project-group">
        <div className="project-group-heading">
          <p className="section-subtitle text-center">01 · SPREADSHEET ANALYTICS</p>
          <h3 className="text-center">Excel Analysis & Interactive Dashboards</h3>
          <p className="text-center">Explore the dashboard previews or open the original workbooks.</p>
        </div>
        <div className="row g-4">
          {spreadsheetProjects.map((project, index) => <SpreadsheetCard key={project.key} project={project} index={index} />)}
        </div>
      </div>

      <ProjectGroup
        title="Python & Jupyter Notebook Projects"
        subtitle="02 · DATA ANALYSIS & DATA SCIENCE"
        projects={getOrderedProjects(analysisPriority)}
        startIndex={2}
      />

      <ProjectGroup
        title="Web & Software Development"
        subtitle="03 · DEVELOPMENT"
        projects={getOrderedProjects(developmentPriority)}
        startIndex={5}
      />
    </section>
  );
}

export default Projects;
