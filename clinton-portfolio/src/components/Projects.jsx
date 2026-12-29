import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Projects.css";
import { FaGithub, FaExternalLinkAlt } from "../icons/icons";

const rawProjects = "https://raw.githubusercontent.com/ClintonJuma/Dev/main/portfolio-backend/media/projects";
const portfolioAssets = "https://clinton-juma.vercel.app";

const spreadsheetProjects = [
  {
    key: "flipkart-sales",
    title: "Flipkart Sales Analysis & Interactive Dashboard",
    category: "Excel Dashboard · Retail Analytics",
    image: `${rawProjects}/flipsales_dashboard.png`,
    workbook: `${rawProjects}/FLIPKART%20SALES%20ANALYSIS.xlsx`,
    description: "An interactive Excel dashboard for exploring retail sales performance, order activity and product trends.",
    problem: "Raw sales records make it difficult to compare performance quickly or identify which categories and periods contribute most to recorded sales.",
    contribution: "Prepared the workbook and built an interactive dashboard that brings key sales measures and category trends into one place.",
    process: ["Structured the source data for analysis", "Used PivotTables and PivotCharts to summarise sales", "Added KPI views and slicers for category and time-based exploration"],
    outcome: "The workbook reports $75.21M in revenue across 1,000 orders and 3,097 units in its dataset. These are dataset totals, not a claimed business uplift.",
    highlights: ["Revenue, order volume and product-performance KPIs", "Interactive slicers for category, year and month"],
    technologies: ["Microsoft Excel", "PivotTables", "PivotCharts", "Slicers"]
  },
  {
    key: "cybersecurity-threats",
    title: "Global Cybersecurity Threats Analysis Dashboard",
    category: "Excel Dashboard · Cybersecurity Analytics",
    image: `${rawProjects}/cyber_sec_dashboard.png`,
    workbook: `${rawProjects}/Global_Cybersecurity_Threats_dashboard.xlsx`,
    description: "An Excel dashboard for comparing reported cyber incidents, attack categories, financial losses and affected users across countries.",
    problem: "Threat datasets are difficult to compare across attack types, locations and years when the key measures are spread across raw records.",
    contribution: "Organised the workbook into an executive-style dashboard with headline measures, attack-type breakdowns and interactive filters.",
    process: ["Prepared and organised the dataset for dashboard analysis", "Built summary measures and visual comparisons", "Added country and year filters to support focused exploration"],
    outcome: "The workbook summarises source-dataset figures including $24.8B in reported losses, 250M+ affected users across 10 countries and 17,289 hours of resolution time. These are dataset figures, not independently verified global totals.",
    highlights: ["Attack-type comparisons including DDoS, phishing and ransomware", "Country- and year-level filtering"],
    technologies: ["Microsoft Excel", "Data Visualisation", "KPI Modelling", "Slicers"]
  }
];

const fallbackProjects = [
  {
    id: 5, title: "Online Retail Analysis & Prediction", category: "Data Analysis · Visualisation · Machine Learning",
    technologies: "Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn",
    github: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Analysis%20Online%20retail%20Shop%20.ipynb",
    demo: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Analysis%20Online%20retail%20Shop%20.ipynb",
    image: `${portfolioAssets}/online_retail.png`
  },
  {
    id: 6, title: "Student Dataset Analysis & Classification", category: "Data Analysis · Visualisation · Machine Learning",
    technologies: "Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn",
    github: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Analysis%20Student%20Depression%20dataset.ipynb",
    demo: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Analysis%20Student%20Depression%20dataset.ipynb",
    image: `${portfolioAssets}/students.png`
  },
  {
    id: 7, title: "Netflix Catalogue Exploratory Analysis", category: "Data Analysis · Visualisation",
    technologies: "Python, Pandas, NumPy, Matplotlib, Seaborn",
    github: "https://github.com/ClintonJuma/Data_Analysis-/blob/main/netflix-catalogue-analysis.ipynb",
    demo: "https://github.com/ClintonJuma/Data_Analysis-/blob/main/netflix-catalogue-analysis.ipynb",
    image: `${portfolioAssets}/netflix.png`
  },
  {
    id: 9, title: "Cybersecurity Attacks Data Analysis", category: "Data Analysis · Visualisation · Machine Learning",
    technologies: "Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn",
    github: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Cyber%20Attacks%20from%202015%20abnalysis%20.ipynb",
    demo: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Cyber%20Attacks%20from%202015%20abnalysis%20.ipynb",
    image: `${portfolioAssets}/cyber.png`
  },
  {
    id: 10, title: "Loan Eligibility Classification: Decision Trees & Random Forest", category: "Machine Learning · Classification",
    technologies: "Python, Pandas, NumPy, Scikit-learn, Decision Trees, Random Forest",
    github: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Decision%20Tree%20and%20Random%20Forest%20Algorithm%20B4.ipynb",
    demo: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Decision%20Tree%20and%20Random%20Forest%20Algorithm%20B4.ipynb",
    image: `${portfolioAssets}/trees.png`
  },
  {
    id: 11, title: "Small Language Model Training with a BPE Tokenizer", category: "Deep Learning · Natural Language Processing",
    technologies: "Python, Tokenisation, Byte Pair Encoding, Neural Networks",
    github: "https://github.com/ClintonJuma/Deep-Mind/blob/main/Training_SLM_with_BPE_Tokenizer.ipynb",
    demo: "https://github.com/ClintonJuma/Deep-Mind/blob/main/Training_SLM_with_BPE_Tokenizer.ipynb",
    image: `${portfolioAssets}/deep.png`
  },
  {
    id: 12, title: "Heart Disease Classification — Interactive ML Demo", category: "Machine Learning · Classification · Streamlit Deployment",
    technologies: "Python, Streamlit, NumPy, Scikit-learn, Render",
    github: "https://github.com/ClintonJuma/Machine-Learning-model",
    demo: "https://heart-disease-classifier-llii.onrender.com",
    image: ""
  },
  {
    id: 8, title: "Zabs Explorers Tourism Website", category: "Web Development · React",
    technologies: "React, JavaScript, React Router, Bootstrap, Vite",
    github: "https://github.com/ClintonJuma/Tours-Website",
    demo: "https://zabs-explorers.onrender.com",
    image: `${portfolioAssets}/tours.jpg`
  }
];

const featuredProjects = {
  5: {
    title: "Online Retail Analysis & Prediction",
    description: "An end-to-end notebook examining online retail transactions, customer and product patterns, and predictive modelling experiments.",
    problem: "Raw retail transactions are difficult to interpret before they are cleaned, explored and summarised into meaningful patterns.",
    contribution: "Prepared the dataset, explored distributions and relationships, visualised findings and experimented with supervised learning models.",
    process: ["Inspected and cleaned the retail data using Pandas", "Explored distributions and relationships with statistical summaries and charts", "Prepared features, split data and experimented with machine-learning models"],
    outcome: "A notebook-based analytical workflow combining exploratory analysis, visualisation and prediction. No production deployment or measured business uplift is claimed.",
    evidence: "The notebook is the primary evidence for the preparation, analysis and modelling steps."
  },
  6: {
    title: "Student Dataset Analysis & Classification",
    description: "A notebook exploring a student-related dataset through data preparation, visual analysis and classification experiments.",
    problem: "Student datasets can contain many related attributes, making it difficult to understand distributions and patterns without systematic analysis.",
    contribution: "Cleaned and explored the records, visualised selected relationships and experimented with machine-learning classification.",
    process: ["Inspected data types, missing values and category distributions", "Prepared and visualised relevant features with Pandas and Seaborn", "Applied train/test splitting and classification experiments"],
    outcome: "An educational data-analysis exercise. Its outputs are not a mental-health diagnosis, clinical screening tool or validated intervention."
  },
  7: {
    title: "Netflix Catalogue Exploratory Analysis",
    description: "An exploratory analysis of a streaming catalogue to examine its content mix, release patterns, countries and genre distribution.",
    problem: "A large catalogue contains trends that are not immediately visible in raw tabular records.",
    contribution: "Cleaned and explored the catalogue dataset and created visual summaries to compare content characteristics.",
    process: ["Reviewed fields, missing values and data types", "Cleaned and transformed records with Pandas", "Used descriptive analysis and visualisation to explore catalogue patterns"],
    outcome: "A notebook-based exploratory analysis, not a production reporting platform."
  },
  9: {
    title: "Cybersecurity Attacks Data Analysis",
    description: "A Python notebook exploring cyber-attack records, visualising incident attributes and experimenting with predictive models.",
    problem: "Cybersecurity datasets need cleaning and exploration before attack attributes and trends can be compared meaningfully.",
    contribution: "Prepared the dataset, examined patterns, produced visualisations and tested several regression approaches.",
    process: ["Inspected and cleaned records with Pandas", "Explored distributions and relationships using Matplotlib and Seaborn", "Prepared features, split the data and experimented with regression models"],
    outcome: "An exploratory notebook using a historical dataset. It is not a live threat-intelligence feed, operational detection system or validated security model."
  },
  10: {
    title: "Loan Eligibility Classification: Decision Trees & Random Forest",
    description: "A supervised-learning exercise that applies tree-based classifiers to a loan eligibility dataset.",
    problem: "The exercise explores how applicant attributes can be used to classify historical loan-eligibility outcomes.",
    contribution: "Prepared the dataset and implemented decision-tree and random-forest modelling workflows.",
    process: ["Reviewed applicant features and the eligibility target", "Prepared data for model training", "Trained tree-based classifiers and examined their predictions"],
    outcome: "An educational machine-learning exercise only. It is not a credit-scoring product or a model validated for real lending decisions."
  },
  12: {
    title: "Heart Disease Classification — Interactive ML Demo",
    description: "A deployed Streamlit interface that loads the saved classification model from the repository and accepts 13 structured feature inputs for an educational prediction demonstration.",
    problem: "A saved machine-learning model is more accessible when it can be explored through a simple interactive interface rather than requiring users to run a notebook locally.",
    contribution: "Restored the repository application, connected the existing saved model to the Streamlit interface and deployed the Python application on Render.",
    process: ["Loads the committed heartdisease_model.sav artifact", "Collects 13 input features through the existing Streamlit form", "Passes inputs to the saved classifier and displays its class output"],
    outcome: "A live educational model-inference demonstration. The repository does not document verified training data, independent validation or measured model performance; the output is not a medical diagnosis and must not guide healthcare decisions.",
    evidence: "The GitHub repository contains the application source, saved model artifact and deployment instructions."
  },
  11: {
    title: "Small Language Model Training with a BPE Tokenizer",
    description: "A deep-learning notebook exploring subword tokenisation and the training workflow for a small next-token language model.",
    problem: "Language models require text to be converted into tokens before sequences can be used for model training.",
    contribution: "Implemented and explored Byte Pair Encoding tokenisation and a small language-model training workflow.",
    process: ["Reviewed text preprocessing and tokenisation", "Explored Byte Pair Encoding vocabulary construction", "Worked through sequence preparation and next-token model training"],
    outcome: "A learning and experimentation notebook, not a production language model or deployed AI service."
  },
  8: {
    title: "Zabs Explorers Tourism Website",
    description: "A responsive React website concept for presenting destinations, travel experiences, a gallery and contact information.",
    problem: "A tourism brand needs a clear, mobile-friendly web presence where visitors can browse sample experiences and find enquiry information.",
    contribution: "Built the multi-page frontend and navigation for the Home, Explore, Gallery, About and Contact sections.",
    process: ["Structured the site using reusable React pages and React Router", "Built responsive layouts with Bootstrap", "Added destination browsing, category filtering and gallery content"],
    outcome: "A deployed frontend demonstration. Prices and tour availability are illustrative; no live booking, payment or enquiry backend is connected."
  }
};

const analysisPriority = [5, 6, 7];
const machineLearningPriority = [12, 9, 10, 11];
const developmentPriority = [8];

function CaseStudy({ study }) {
  return (
    <details className="project-case-study">
      <summary>Explore the project case study</summary>
      <div className="case-study-content">
        <div className="case-study-block"><h5>The challenge</h5><p>{study.problem}</p></div>
        <div className="case-study-block"><h5>My contribution</h5><p>{study.contribution}</p></div>
        <div className="case-study-block"><h5>Approach</h5><ol>{study.process.map((step) => <li key={step}>{step}</li>)}</ol></div>
        <div className="case-study-block case-study-outcome"><h5>Outcome & scope</h5><p>{study.outcome}</p></div>
        {study.evidence && <p className="case-study-evidence">{study.evidence}</p>}
      </div>
    </details>
  );
}

function ProjectCard({ project, copy, index }) {
  const technologies = (project.technologies || "").split(",").map((tech) => tech.trim()).filter(Boolean);
  return (
    <div className="col-md-6 col-lg-6 mb-4" key={project.id} data-aos="zoom-in" data-aos-delay={index * 100}>
      <article className="project-card h-100">
        {project.image && <img src={project.image} alt={copy.title} className="project-image" loading="lazy" />}
        <div className="project-content">
          <h4>{copy.title}</h4>
          <p className="project-category">{project.category}</p>
          <p className="project-description">{copy.description}</p>
          <CaseStudy study={copy} />
          <div className="project-tech">{technologies.map((tech) => <span key={tech} className="project-chip">{tech}</span>)}</div>
          <div className="project-buttons mt-auto">
            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-primary hero-btn"><FaGithub className="button-icon" /> {Number(project.id) === 8 || Number(project.id) === 12 ? "Source Code" : "View Notebook"}</a>}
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
          <div className="spreadsheet-highlights"><h5>Dashboard capabilities</h5><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div className="project-tech">{project.technologies.map((tech) => <span key={tech} className="project-chip">{tech}</span>)}</div>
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
      <div className="project-group-heading"><p className="section-subtitle text-center">{subtitle}</p><h3 className="text-center">{title}</h3></div>
      <div className="row g-4">{projects.map((project, index) => <ProjectCard key={project.id} project={project} copy={featuredProjects[Number(project.id)]} index={startIndex + index} />)}</div>
    </div>
  );
}

function Projects() {
  const [projectsData, setProjectsData] = useState([]);

  useEffect(() => {
    axios.get("https://clinton-portfolio-backend.onrender.com/api/projects/")
      .then((response) => setProjectsData(Array.isArray(response.data) ? response.data : []))
      .catch((error) => console.error("Portfolio API unavailable; showing curated project links.", error));
  }, []);

  // Keep selected work visible even when the API is slow or unavailable. API records
  // enrich the curated links, while the local entries provide a reliable fallback.
  const availableProjects = fallbackProjects.map((fallback) => ({
    ...(projectsData.find((project) => Number(project.id) === Number(fallback.id)) || {}),
    // Curated links and case-study metadata stay authoritative; the API enriches
    // display records but cannot replace links after notebooks are reorganised.
    ...fallback
  }));
  const getOrderedProjects = (ids) => ids.map((id) => availableProjects.find((project) => Number(project.id) === id)).filter(Boolean);

  return (
    <section id="projects" className="container py-5">
      <p className="section-subtitle text-center">SELECTED TECHNICAL WORK</p>
      <h2 className="section-title text-center mb-3">Projects demonstrating practical capabilities</h2>
      <p className="text-center projects-intro mb-5">
        Each project highlights the problem explored, the approach taken and the evidence available.
        Dataset findings are not presented as independently verified business outcomes.
      </p>

      <div className="project-group">
        <div className="project-group-heading">
          <p className="section-subtitle text-center">01 · SPREADSHEET ANALYTICS</p>
          <h3 className="text-center">Excel Analysis & Interactive Dashboards</h3>
          <p className="text-center">View the dashboard previews or download the original Excel workbooks.</p>
        </div>
        <div className="row g-4">{spreadsheetProjects.map((project, index) => <SpreadsheetCard key={project.key} project={project} index={index} />)}</div>
      </div>

      <ProjectGroup title="Data Analysis & Visualisation" subtitle="02 · PYTHON & JUPYTER NOTEBOOKS" projects={getOrderedProjects(analysisPriority)} startIndex={2} />
      <ProjectGroup title="Machine Learning & Deep Learning" subtitle="03 · MODEL EXPERIMENTS" projects={getOrderedProjects(machineLearningPriority)} startIndex={5} />
      <ProjectGroup title="Web & Software Development" subtitle="04 · DEVELOPMENT" projects={getOrderedProjects(developmentPriority)} startIndex={8} />
    </section>
  );
}

export default Projects;
