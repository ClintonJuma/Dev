import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Projects.css";
import { FaGithub, FaExternalLinkAlt } from "../icons/icons";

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
const priority = [8, 9, 5, 7];

function Projects() {
  const [projectsData, setProjectsData] = useState([]);

  useEffect(() => {
    axios.get("https://clinton-portfolio-backend.onrender.com/api/projects/")
      .then((response) => setProjectsData(response.data))
      .catch((error) => console.error("Error fetching projects:", error));
  }, []);

  const selectedProjects = priority
    .map((id) => projectsData.find((project) => Number(project.id) === id))
    .filter(Boolean);

  return (
    <section id="projects" className="container py-5">
      <p className="section-subtitle text-center">SELECTED TECHNICAL WORK</p>
      <h2 className="section-title text-center mb-3">Projects demonstrating practical ICT capabilities</h2>
      <p className="text-center mb-5">
        A focused selection spanning digital delivery, cybersecurity data analysis
        and data-driven problem-solving.
      </p>
      <div className="row g-4">
        {selectedProjects.map((project, index) => {
          const copy = featuredProjects[Number(project.id)];
          return (
            <div className="col-md-6 col-lg-6 mb-4" key={project.id} data-aos="zoom-in" data-aos-delay={index * 100}>
              <div className="project-card h-100">
                <img src={project.image || "/default-project.png"} alt={copy.title} className="project-image" />
                <div className="project-content">
                  <h4>{copy.title}</h4>
                  <p className="project-category">{project.category}</p>
                  <p className="project-description">{copy.description}</p>
                  <div className="project-tech">
                    {project.technologies.split(",").map((tech) => (
                      <span key={tech.trim()} className="project-chip">{tech.trim()}</span>
                    ))}
                  </div>
                  <div className="project-buttons mt-auto">
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-primary hero-btn"><FaGithub className="button-icon" /> Source Code</a>}
                    {project.demo && project.demo !== project.github && <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-outline-light hero-btn"><FaExternalLinkAlt className="button-icon" /> Live Demo</a>}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
