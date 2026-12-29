import "../styles/Projects.css";

const rawProjects = "https://raw.githubusercontent.com/ClintonJuma/Dev/main/portfolio-backend/media/projects";
const portfolioAssets = "https://clinton-juma.vercel.app";

const excelProjects = [
  {
    title: "Flipkart Sales Analysis & Dashboard",
    image: `${rawProjects}/flipsales_dashboard.png`,
    workbook: `${rawProjects}/FLIPKART%20SALES%20ANALYSIS.xlsx`,
    summary: "Built an interactive Excel dashboard to explore retail revenue, orders and product trends.",
    evidence: "Dataset summary: $75.21M revenue · 1,000 orders · 3,097 units.",
    tools: ["Excel", "PivotTables", "PivotCharts", "Slicers"]
  },
  {
    title: "Global Cybersecurity Threats Dashboard",
    image: `${rawProjects}/cyber_sec_dashboard.png`,
    workbook: `${rawProjects}/Global_Cybersecurity_Threats_dashboard.xlsx`,
    summary: "Created an Excel dashboard to compare cyber incidents, attack types, reported losses and affected users.",
    evidence: "Explore the dataset by attack type, country and year; figures represent the source dataset.",
    tools: ["Excel", "Data Analysis", "PivotCharts", "Slicers"]
  }
];

const notebookProjects = [
  {
    title: "Online Retail Analysis & Prediction",
    action: "View Analysis",
    summary: "Cleaned and explored retail transactions, visualised customer and product patterns, and tested predictive models.",
    image: `${portfolioAssets}/online_retail.png`,
    url: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Analysis%20Online%20retail%20Shop%20.ipynb",
    tools: ["Python", "Pandas", "Matplotlib", "Scikit-learn"]
  },
  {
    title: "Student Dataset Analysis & Classification",
    action: "View Analysis",
    summary: "Prepared a student dataset, explored feature relationships and tested classification methods.",
    image: `${portfolioAssets}/students.png`,
    url: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Analysis%20Student%20Depression%20dataset.ipynb",
    tools: ["Python", "Pandas", "Seaborn", "Scikit-learn"]
  },
  {
    title: "Netflix Catalogue Analysis",
    action: "View Analysis",
    summary: "Analysed catalogue data to explore content types, release patterns, countries and genres.",
    image: `${portfolioAssets}/netflix.png`,
    url: "https://github.com/ClintonJuma/Data_Analysis-/blob/main/netflix-catalogue-analysis.ipynb",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib"]
  }
];

const machineLearningProjects = [
  {
    title: "Heart Disease Classification",
    summary: "An interactive Streamlit demo that loads a saved Scikit-learn model and accepts 13 input features for an educational classification prediction.",
    image: "/heart-ml-visual.svg",
    imageAlt: "Digital heart illustration representing a machine-learning classification project",
    url: "https://heart-disease-classifier-llii.onrender.com",
    action: "Live Demo",
    tools: ["Python", "Streamlit", "Scikit-learn"],
    note: "Educational demonstration only; not a medical diagnostic tool."
  },
  {
    title: "Cybersecurity Attacks Analysis",
    summary: "Explored historical cyber-attack records, visualised patterns and experimented with predictive analysis.",
    image: `${portfolioAssets}/cyber.png`,
    url: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Cyber%20Attacks%20from%202015%20abnalysis%20.ipynb",
    action: "View Analysis",
    tools: ["Python", "Pandas", "Visualisation", "Scikit-learn"]
  },
  {
    title: "Loan Eligibility Classification",
    summary: "Prepared applicant data and compared Decision Tree and Random Forest classification approaches.",
    image: `${portfolioAssets}/trees.png`,
    url: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Decision%20Tree%20and%20Random%20Forest%20Algorithm%20B4.ipynb",
    action: "View Analysis",
    tools: ["Python", "Pandas", "Decision Trees", "Random Forest"]
  },
  {
    title: "Small Language Model with BPE Tokenisation",
    summary: "Explored Byte Pair Encoding and the workflow for preparing sequences and training a small language model.",
    image: `${portfolioAssets}/deep.png`,
    url: "https://github.com/ClintonJuma/Deep-Mind/blob/main/Training_SLM_with_BPE_Tokenizer.ipynb",
    action: "View Analysis",
    tools: ["Python", "BPE", "Tokenisation", "Deep Learning"]
  }
];

const developmentProjects = [
  {
    title: "Zabs Legacy Homes",
    summary: "Developed a responsive real-estate platform where visitors can browse and filter property listings, view property details, and submit general enquiries or viewing requests. Includes a Django admin for managing listings and enquiries.",
    image: "https://raw.githubusercontent.com/ClintonJuma/RealEstate-website/main/realestate/properties/static/banner1.jpg",
    url: "https://zabs-legacy-homes.onrender.com",
    sourceUrl: "https://github.com/ClintonJuma/RealEstate-website",
    action: "Show Demo",
    tools: ["Django", "Python", "PostgreSQL", "Bootstrap", "Render", "Neon"]
  },
  {
    title: "Zabs Explorers Tours Website",
    summary: "Built a responsive React tourism website with destination browsing, gallery and contact pages.",
    image: `${portfolioAssets}/tours.jpg`,
    url: "https://zabs-explorers.onrender.com",
    action: "View Demo",
    tools: ["React", "JavaScript", "Bootstrap", "Vite"]
  }
];

function ProjectCard({ project, excel = false }) {
  return (
    <div className="col-md-6 col-lg-6 mb-4">
      <article className="project-card h-100">
        <img
          src={project.image}
          alt={project.imageAlt || `${project.title} project preview`}
          className={`project-image ${excel ? "spreadsheet-project-image" : ""}`}
          loading="lazy"
          decoding="async"
        />
        <div className="project-content">
          <h4>{project.title}</h4>
          <p className="project-description">{project.summary}</p>
          {project.evidence && <p className="project-evidence">{project.evidence}</p>}
          <div className="project-tech" aria-label="Technologies used">
            {project.tools.map((tool) => <span key={tool} className="project-chip">{tool}</span>)}
          </div>
          {project.note && <p className="project-note">{project.note}</p>}
          <div className="project-buttons mt-auto">
            {excel ? (
              <>
                <a href={project.workbook} download className="btn btn-primary hero-btn">Download Workbook</a>
                <a href={project.image} target="_blank" rel="noreferrer" className="btn btn-outline-light hero-btn">View Dashboard</a>
              </>
            ) : (
              <>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary hero-btn">{project.action}</a>
                {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light hero-btn">Source Code</a>}
              </>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

function ProjectGroup({ title, projects, excel = false, browseLink }) {
  return (
    <div className="project-group">
      <div className="project-group-heading">
        <h3 className="text-center">{title}</h3>
      </div>
      <div className="row g-4">
        {projects.map((project) => <ProjectCard key={project.title} project={project} excel={excel} />)}
      </div>
      {browseLink && (
        <div className="project-group-link">
          <a href={browseLink.url} target="_blank" rel="noopener noreferrer">{browseLink.label}</a>
        </div>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="container py-5">
      <p className="section-subtitle text-center">SELECTED WORK</p>
      <h2 className="section-title text-center mb-5">Projects</h2>
      <ProjectGroup title="Excel Dashboards" projects={excelProjects} excel />
      <ProjectGroup title="Data Analysis & Jupyter Notebooks" projects={notebookProjects} browseLink={{ label: "Browse all 41 Jupyter notebooks", url: "https://github.com/ClintonJuma/Data_Analysis-" }} />
      <ProjectGroup title="Machine Learning & Deep Learning" projects={machineLearningProjects} />
      <ProjectGroup title="Web Development" projects={developmentProjects} />
    </section>
  );
}

export default Projects;
