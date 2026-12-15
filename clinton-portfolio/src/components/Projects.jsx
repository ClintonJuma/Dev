import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Projects.css";
import { FaGithub, FaExternalLinkAlt } from "../icons/icons";

const rawProjects = "https://raw.githubusercontent.com/ClintonJuma/Dev/main/portfolio-backend/media/projects";

const spreadsheetProjects = [
  {
    key: "flipkart-sales",
    title: "Flipkart Sales Analysis & Interactive Dashboard",
    category: "Excel Dashboard · Retail Analytics",
    image: `${rawProjects}/flipsales_dashboard.png`,
    workbook: `${rawProjects}/FLIPKART%20SALES%20ANALYSIS.xlsx`,
    description: "An interactive view of retail performance, designed to make sales activity and product trends easier to explore.",
    problem: "Sales records are difficult to interpret quickly when key measures and trends are scattered across rows of transaction data.",
    contribution: "Prepared the workbook and built an interactive Excel dashboard to bring headline sales measures and category trends into one view.",
    process: ["Structured the source data for analysis", "Used PivotTables and PivotCharts to summarise sales", "Added KPI views and slicers for category and time-based exploration"],
    outcome: "Delivered a reusable dashboard for exploring $75.21M in recorded revenue across 1,000 orders and 3,097 units. These are dataset totals, not a claimed business uplift.",
    highlights: ["Revenue, order volume and product-performance KPIs", "Interactive slicers for category, year and month"],
    technologies: ["Microsoft Excel", "PivotTables", "PivotCharts", "Slicers"]
  },
  {
    key: "cybersecurity-threats",
    title: "Global Cybersecurity Threats Analysis Dashboard",
    category: "Excel Dashboard · Cybersecurity Analytics",
    image: `${rawProjects}/cyber_sec_dashboard.png`,
    workbook: `${rawProjects}/Global_Cybersecurity_Threats_dashboard.xlsx`,
    description: "A threat-intelligence dashboard for exploring reported cyber incidents, financial losses and affected users across countries.",
    problem: "Threat datasets can be difficult to compare across attack types, locations and time periods without a consolidated view.",
    contribution: "Organised the workbook into an executive-style dashboard with headline measures, attack-type breakdowns and interactive filters.",
    process: ["Prepared and organised the dataset for dashboard analysis", "Built summary measures and visual comparisons", "Added country and year filters to support focused exploration"],
    outcome: "The dashboard summarises dataset figures including $24.8B in reported losses, 250M+ affected users across 10 countries and 17,289 hours of resolution time. These are source-data figures, not independently verified real-world totals.",
    highlights: ["DDoS, phishing, ransomware, SQL injection and MitM breakdowns", "Country- and year-level filtering for comparing reported measures"],
    technologies: ["Microsoft Excel", "Data Visualisation", "KPI Modelling", "Slicers"]
  }
];

const featuredProjects = {
  8: {
    title: "Tourism Website & Digital Customer Experience",
    description: "A responsive website project focused on presenting a tourism business and its offering clearly across screen sizes.",
    problem: "A tourism business needs an accessible online presence where visitors can understand its offering and navigate key information.",
    contribution: "Built the frontend experience and structured the site content and interface for responsive browsing.",
    process: ["Structured pages with HTML and React components", "Applied CSS and Bootstrap for layout and responsive behaviour", "Used JavaScript to support interface interactions"],
    outcome: "Delivered a responsive website project. No verified traffic, enquiry or conversion results are currently available.",
    evidence: "Review the source code and live demo to inspect the implementation."
  },
  9: {
    title: "Cybersecurity Incident Data Analysis",
    description: "A Python notebook project exploring cyber-attack data to identify patterns across incident attributes.",
    problem: "Cybersecurity records need cleaning and exploration before meaningful comparisons and patterns can be examined.",
    contribution: "Prepared and analysed the dataset, created visualisations and experimented with machine-learning approaches.",
    process: ["Inspected and cleaned data using Python and Pandas", "Explored distributions and relationships using NumPy and visualisation", "Experimented with machine-learning methods to examine patterns"],
    outcome: "Produced a notebook-based analytical workflow. This is exploratory analysis, not a deployed threat-detection product or a validated security model.",
    evidence: "Open the analysis notebook to inspect the data preparation, exploration and modelling work."
  },
  5: {
    title: "Retail Operations Data Analysis & Prediction",
    description: "An end-to-end exploratory analysis of online retail data, with predictive modelling experiments.",
    problem: "Raw retail transactions require preparation and analysis before they can reveal customer, product and sales patterns.",
    contribution: "Cleaned and explored the dataset, visualised relationships and trained predictive models as part of an analytical workflow.",
    process: ["Prepared and validated data using Python and Pandas", "Performed exploratory analysis and visualisation", "Applied modelling workflows and reviewed model performance"],
    outcome: "Created a reproducible analysis and modelling exercise. No independently measured business uplift or production model deployment is claimed.",
    evidence: "Open the notebook to review the analysis and modelling workflow."
  },
  7: {
    title: "Media Catalogue Data Exploration",
    description: "An exploratory analysis of a streaming-media catalogue to understand its content mix and distribution.",
    problem: "A large media catalogue contains patterns that are not immediately visible in raw tabular records.",
    contribution: "Cleaned and explored the catalogue dataset and created visual summaries of its characteristics.",
    process: ["Reviewed fields, missing values and data types", "Cleaned and transformed records with Pandas", "Used descriptive analysis and Matplotlib visualisations to explore catalogue patterns"],
    outcome: "Delivered a notebook-based exploratory analysis. It is a data exploration project rather than a production reporting platform.",
    evidence: "Open the analysis notebook to inspect the cleaning, exploration and visualisation."
  }
};

const analysisPriority = [9, 5, 7];
const developmentPriority = [8];

function CaseStudy({ study }) {
  return (
    <details className="project-case-study">
      <summary>Explore the project case study</summary>
      <div className="case-study-content">
        <div className="case-study-block">
          <h5>The challenge</h5>
          <p>{study.problem}</p>
        </div>
        <div className="case-study-block">
          <h5>My contribution</h5>
          <p>{study.contribution}</p>
        </div>
        <div className="case-study-block">
          <h5>Approach</h5>
          <ol>{study.process.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
        <div className="case-study-block case-study-outcome">
          <h5>Outcome & scope</h5>
          <p>{study.outcome}</p>
        </div>
        {study.evidence && <p className="case-study-evidence">{study.evidence}</p>}
      </div>
    </details>
  );
}

function ProjectCard({ project, copy, index }) {
  if (!copy) return null;
  const technologies = (project.technologies || "")
    .split(",")
    .map((tech) => tech.trim())
    .filter(Boolean);

  return (
    <div className="col-md-6 col-lg-6 mb-4" key={project.id} data-aos="zoom-in" data-aos-delay={index * 100}>
      <article className="project-card h-100">
        {project.image && <img src={project.image} alt={copy.title} className="project-image" loading="lazy" />}
        <div className="project-content">
          <h4>{copy.title}</h4>
          <p className="project-category">{project.category}</p>
          <p className="project-description">{copy.description}</p>
          <CaseStudy study={copy} />
          <div className="project-tech">
            {technologies.map((tech) => <span key={tech} className="project-chip">{tech}</span>)}
          </div>
          <div className="project-buttons mt-auto">
            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-primary hero-btn"><FaGithub className="button-icon" /> {Number(project.id) === 9 || Number(project.id) === 5 || Number(project.id) === 7 ? "View Analysis" : "Source Code"}</a>}
            {project.demo && project.demo !== project.github && <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-outline-light hero-btn"><FaExternalLinkAlt className="button-icon" /> Live Demo</a>}
          </div>
        </div>
      </article>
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
          <CaseStudy study={project} />
          <div className="spreadsheet-highlights">
            <h5>Dashboard capabilities</h5>
            <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="project-tech">
            {project.technologies.map((tech) => <span key={tech} className="project-chip">{tech}</span>)}
          </div>
          <div className="project-buttons mt-auto spreadsheet-project-buttons">
            <a href={project.workbook} download className="btn btn-primary hero-btn">Download Excel Workbook</a>
            <a href={project.image} target="_blank" rel="noreferrer" className="btn btn-outline-light hero-btn"><FaExternalLinkAlt className="button-icon" /> View Dashboard</a>
          </div>
          <p className="spreadsheet-note">Download the workbook and open it in Excel to explore the dashboard and interactive filters.</p>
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
      <h2 className="section-title text-center mb-3">Projects demonstrating practical capabilities</h2>
      <p className="text-center projects-intro mb-5">
        Explore the problem, approach, work delivered and supporting evidence behind selected projects.
        Each case study distinguishes demonstrated outputs from outcomes that have not been measured.
      </p>

      <div className="project-group">
        <div className="project-group-heading">
          <p className="section-subtitle text-center">01 · SPREADSHEET ANALYTICS</p>
          <h3 className="text-center">Excel Analysis & Interactive Dashboards</h3>
          <p className="text-center">Open a dashboard preview or download the workbook to explore it yourself.</p>
        </div>
        <div className="row g-4">
          {spreadsheetProjects.map((project, index) => <SpreadsheetCard key={project.key} project={project} index={index} />)}
        </div>
      </div>

      <ProjectGroup title="Python & Jupyter Notebook Projects" subtitle="02 · DATA ANALYSIS & DATA SCIENCE" projects={getOrderedProjects(analysisPriority)} startIndex={2} />
      <ProjectGroup title="Web & Software Development" subtitle="03 · DEVELOPMENT" projects={getOrderedProjects(developmentPriority)} startIndex={5} />
    </section>
  );
}

export default Projects;
