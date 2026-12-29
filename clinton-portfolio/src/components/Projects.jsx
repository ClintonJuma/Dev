import retailPreview from "../assets/images/online_retail.png";

const media = "https://raw.githubusercontent.com/ClintonJuma/Dev/main/portfolio-backend/media/projects";
const publicAssets = "https://clinton-juma.vercel.app";

const groups = [
  {
    title: "Web development",
    description: "Full-stack applications and practical digital products.",
    projects: [
      {
        title: "Zabs Explorers — Tours Platform",
        category: "Full-stack web application",
        image: `${publicAssets}/tours.jpg`,
        alt: "Preview of the Zabs Explorers tours website",
        problem: "A tourism business needs a clear way for visitors to discover destinations and make enquiries.",
        solution: "Built a responsive tourism platform with destination browsing, a gallery and enquiry workflows, backed by an API and a database with staff administration.",
        stack: ["React", "JavaScript", "Node.js", "PostgreSQL", "Render", "Neon"],
        link: "https://zabs-explorers-app.onrender.com",
        linkLabel: "View live website"
      },
      {
        title: "Zabs Legacy Homes",
        category: "Real-estate web application",
        image: "https://raw.githubusercontent.com/ClintonJuma/RealEstate-website/main/realestate/properties/static/banner1.jpg",
        alt: "Property listing banner from Zabs Legacy Homes",
        problem: "Property information and viewing enquiries need to be presented in one accessible online experience.",
        solution: "Developed a responsive property platform with searchable listings, property detail pages, enquiry and viewing-request forms, plus Django administration.",
        stack: ["Python", "Django", "PostgreSQL", "Bootstrap", "Render", "Neon"],
        link: "https://zabs-legacy-homes.onrender.com",
        linkLabel: "View live website"
      }
    ]
  },
  {
    title: "Data analysis & dashboards",
    description: "Exploratory analysis, reporting and interactive views of real datasets.",
    projects: [
      {
        title: "Flipkart Sales Analysis & Dashboard",
        category: "Excel dashboard",
        image: `${media}/flipsales_dashboard.png`,
        alt: "Flipkart sales analysis dashboard",
        problem: "Retail transaction data can be difficult to interpret quickly across products, orders and revenue.",
        solution: "Organised the data into an interactive dashboard using PivotTables, charts and slicers to explore sales patterns.",
        stack: ["Excel", "PivotTables", "PivotCharts", "Slicers"],
        link: `${media}/FLIPKART%20SALES%20ANALYSIS.xlsx`,
        linkLabel: "Download workbook"
      },
      {
        title: "Global Cybersecurity Threats Dashboard",
        category: "Excel dashboard",
        image: `${media}/cyber_sec_dashboard.png`,
        alt: "Global cybersecurity threats dashboard",
        problem: "Incident records are more useful when trends can be compared by attack type, geography and year.",
        solution: "Created an interactive dashboard to explore reported attacks, losses and affected users in the source dataset.",
        stack: ["Excel", "Data analysis", "PivotCharts", "Slicers"],
        link: `${media}/Global_Cybersecurity_Threats_dashboard.xlsx`,
        linkLabel: "Download workbook"
      },
      {
        title: "Online Retail Analysis & Prediction",
        category: "Python notebook",
        image: retailPreview,
        alt: "Online retail analysis visualisation",
        problem: "Raw retail transactions need cleaning and exploration before useful customer and product patterns can be assessed.",
        solution: "Cleaned and explored transaction data, visualised patterns and experimented with predictive models.",
        stack: ["Python", "Pandas", "Matplotlib", "Scikit-learn"],
        link: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Analysis%20Online%20retail%20Shop%20.ipynb",
        linkLabel: "View analysis"
      },
      {
        title: "Student Dataset Analysis",
        category: "Python notebook",
        image: `${publicAssets}/students.png`,
        alt: "Student dataset analysis preview",
        problem: "A classification dataset needs preparation and exploratory analysis before model results can be interpreted.",
        solution: "Prepared the dataset, explored feature relationships and tested classification methods.",
        stack: ["Python", "Pandas", "Seaborn", "Scikit-learn"],
        link: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Analysis%20Student%20Depression%20dataset.ipynb",
        linkLabel: "View analysis"
      },
      {
        title: "Netflix Catalogue Analysis",
        category: "Python notebook",
        image: `${publicAssets}/netflix.png`,
        alt: "Netflix catalogue analysis preview",
        problem: "Catalogue data contains patterns across content type, release year, country and genre.",
        solution: "Explored and visualised catalogue records to compare content distribution and release patterns.",
        stack: ["Python", "Pandas", "NumPy", "Matplotlib"],
        link: "https://github.com/ClintonJuma/Data_Analysis-/blob/main/Revised%20Analysis-Netflix1.ipynb",
        linkLabel: "View analysis"
      }
    ]
  },
  {
    title: "Machine learning & applied exploration",
    description: "Small applied projects exploring predictive models and machine-learning workflows.",
    projects: [
      {
        title: "Heart Disease Classification",
        category: "Interactive ML demo",
        image: "/heart-ml-visual.svg",
        alt: "Illustration representing a heart disease classification demo",
        problem: "A trained classification model needs a simple interface for exploring how input features affect its output.",
        solution: "Created a Streamlit demonstration that loads a saved Scikit-learn model and accepts 13 input features for an educational prediction.",
        stack: ["Python", "Streamlit", "Scikit-learn"],
        link: "https://heart-disease-classifier-llii.onrender.com",
        linkLabel: "Open demo",
        note: "Educational demonstration only; not a medical diagnostic tool."
      },
      {
        title: "Cybersecurity Attacks Analysis",
        category: "Python notebook",
        image: `${publicAssets}/cyber.png`,
        alt: "Cybersecurity data analysis preview",
        problem: "Historical cyber-attack records need to be explored to identify patterns in the available data.",
        solution: "Analysed attack records, visualised trends and experimented with predictive analysis.",
        stack: ["Python", "Pandas", "Visualisation", "Scikit-learn"],
        link: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Cyber%20Attacks%20from%202015%20abnalysis%20.ipynb",
        linkLabel: "View analysis"
      },
      {
        title: "N-grams vs Transformers",
        category: "Deep-learning notebook",
        image: `${publicAssets}/deep.png`,
        alt: "Deep-learning study project preview",
        problem: "Language models represent context in different ways, from fixed-length n-gram windows to transformer architectures.",
        solution: "Explored the differences between n-gram language models and transformer-based approaches in a Python notebook.",
        stack: ["Python", "N-grams", "Transformers", "Deep learning"],
        link: "https://github.com/ClintonJuma/Deep-Mind/blob/main/NGrams_vs_Tranformers.ipynb",
        linkLabel: "View notebook"
      },
      {
        title: "BPE Tokenizer Implementation",
        category: "NLP / tokenisation",
        image: `${publicAssets}/bpe.jpg`,
        alt: "Byte Pair Encoding tokenizer project preview",
        problem: "Language models need a way to break text into reusable subword units.",
        solution: "Implemented a Byte Pair Encoding tokenizer to explore how repeated character pairs are merged into tokens.",
        stack: ["Python", "BPE", "Tokenisation", "NLP fundamentals"],
        link: "https://github.com/ClintonJuma/Deep-Mind/blob/main/BPE_Tokenizer.ipynb",
        linkLabel: "View notebook"
      },
      {
        title: "Loan Eligibility Classification",
        category: "Machine-learning notebook",
        image: `${publicAssets}/trees.png`,
        alt: "Decision tree and random forest project preview",
        problem: "Applicant data requires preparation and a consistent way to compare classification approaches.",
        solution: "Prepared the dataset and compared Decision Tree and Random Forest classification methods.",
        stack: ["Python", "Pandas", "Decision Trees", "Random Forest"],
        link: "https://github.com/ClintonJuma/DATA-SCIENCE--ML/blob/main/Decision%20Tree%20and%20Random%20Forest%20Algorithm%20B4.ipynb",
        linkLabel: "View analysis"
      },
      {
        title: "Small Language Model with BPE",
        category: "Deep-learning exploration",
        image: `${publicAssets}/deep.png`,
        alt: "Small language model and tokenisation project preview",
        problem: "Text modelling requires a tokenisation process that turns text into manageable sequences.",
        solution: "Explored Byte Pair Encoding and the workflow for preparing sequences for a small language model.",
        stack: ["Python", "BPE", "Tokenisation", "Deep learning"],
        link: "https://github.com/ClintonJuma/Deep-Mind/blob/main/Training_SLM_with_BPE_Tokenizer.ipynb",
        linkLabel: "View analysis"
      }
    ]
  }
];

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
        <span className="project-category">{project.category}</span>
      </div>
      <div className="project-body">
        <h4>{project.title}</h4>
        <div className="project-story">
          <div><span>Problem</span><p>{project.problem}</p></div>
          <div><span>Solution</span><p>{project.solution}</p></div>
        </div>
        <div className="project-stack" aria-label="Technology stack">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        {project.note && <p className="project-note">{project.note}</p>}
        <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">
          {project.linkLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section id="projects" className="content-section projects-section">
      <div className="section-shell">
        <div className="section-heading section-heading-row">
          <div><p className="eyebrow">03 — Selected work</p><h2>Projects built to <span>solve problems.</span></h2></div>
          <p className="section-aside">A selection of web applications, dashboards and analytical projects. Each card links to a live demo, workbook or notebook where available.</p>
        </div>
        {groups.map((group, index) => (
          <div className="project-group" key={group.title}>
            <div className="project-group-heading"><div><span>0{index + 1}</span><h3>{group.title}</h3></div><p>{group.description}</p></div>
            <div className="projects-grid">{group.projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
            {group.title === "Data analysis & dashboards" && (
              <a className="text-link browse-link" href="https://github.com/ClintonJuma/Data_Analysis-" target="_blank" rel="noopener noreferrer">
                Browse the wider analysis repository <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
