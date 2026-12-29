import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "https://clinton-portfolio-backend.onrender.com/api/projects";

const fallbackEducation = [{
  id: "degree-fallback",
  title: "BSc in Information Science (Informatics Specialization)",
  institution: "Technical University of Kenya",
  level: "Bachelor’s degree",
  description: "Completed December 2023."
}];

const fallbackCertifications = [
  "Google IT Support Professional Certificate",
  "IBM Technical Support Certificate",
  "Cisco Networking Support & Security",
  "Cisco Computer Hardware Basics",
  "Google Data Analytics",
  "Data Science with Python",
  "Full Stack Web Development",
  "KASNEB CISSE Foundation"
];

function Education() {
  const [education, setEducation] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      axios.get(`${API_BASE}/education/`, { timeout: 12000 }),
      axios.get(`${API_BASE}/certifications/`, { timeout: 12000 })
    ]).then(([educationResponse, certificationResponse]) => {
      if (!active) return;
      setEducation(Array.isArray(educationResponse.data) ? educationResponse.data : []);
      setCertifications(Array.isArray(certificationResponse.data) ? certificationResponse.data : []);
    }).catch(() => {
      if (!active) return;
      setLoadError(true);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const displayedEducation = education.length ? education : fallbackEducation;

  return (
    <section id="education" className="content-section education-section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="eyebrow">04 — Education &amp; credentials</p>
          <h2>Grounded in learning.<br /><span>Focused on application.</span></h2>
        </div>
        <div className="education-layout">
          <div className="degree-panel">
            <span className="panel-label">Academic background</span>
            {displayedEducation.map((item) => (
              <article className="degree-item" key={item.id || item.title}>
                <span className="degree-icon" aria-hidden="true">✳</span>
                <div>
                  <h3>{item.title?.toLowerCase().includes("informatics") ? "BSc in Information Science (Informatics Specialization)" : item.title}</h3>
                  <p className="degree-institution">{item.institution}</p>
                  <p>{item.description || item.level}</p>
                  {item.document && <a className="text-link" href={item.document} target="_blank" rel="noopener noreferrer">View degree certificate <span aria-hidden="true">↗</span></a>}
                </div>
              </article>
            ))}
          </div>
          <div className="cert-panel">
            <div className="cert-panel-heading"><span className="panel-label">Professional development</span><span className="cert-count">{certifications.length || fallbackCertifications.length} credentials</span></div>
            {loading ? (
              <p className="data-state" role="status">Loading credentials…</p>
            ) : (
              <ul className="cert-list">
                {(certifications.length ? certifications : fallbackCertifications.map((title) => ({ id: title, title }))).map((cert) => (
                  <li key={cert.id || cert.title}>
                    <div><strong>{cert.title}</strong>{cert.issuer && <span>{cert.issuer}</span>}</div>
                    {cert.certificate && <a href={cert.certificate} target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.title} certificate`}>View ↗</a>}
                  </li>
                ))}
              </ul>
            )}
            {loadError && <p className="data-note">The live credential service could not be reached. Showing the saved credential list where available.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
