import "../styles/About.css";

function About() {
  const highlights = [
    { title: "ICT Service Delivery", detail: "First-line support for 50+ staff and students during my University of Nairobi attachment." },
    { title: "Endpoint & Network Support", detail: "Hands-on maintenance of 20+ computers, configuration support for 10+ wireless routers, and installation of 15+ printers." },
    { title: "Business Information", detail: "Organise, digitise and maintain project records, tender documents and correspondence across 10+ projects at Yarrow Company Limited." },
    { title: "Professional Development", detail: "Google IT Support Professional Certificate, IBM IT Support Technician, Cisco networking and hardware credentials, and a BSc in Information Science (IT Specialization)." }
  ];

  return (
    <section id="about" className="container py-5" data-aos="fade-right">
      <div className="row">
        <div className="col-lg-7">
          <p className="section-subtitle">ABOUT ME</p>
          <h2 className="section-title">Reliable ICT operations. Practical problem-solving. Better digital workflows.</h2>
          <p>
            I am an Information Science graduate specialising in IT, with practical
            experience supporting users, maintaining end-user equipment, diagnosing
            hardware and connectivity faults, and helping keep office technology
            operational. In my current role as an ICT Officer at Yarrow Company
            Limited, I support day-to-day ICT and administrative operations while
            organising and digitising project information across more than 10 projects.
          </p>
          <p>
            During my ICT attachment at the University of Nairobi, I provided
            first-line support to more than 50 staff and students, maintained
            computers and peripherals, configured wireless routers, repaired
            Ethernet cables, and supported antivirus and software patching.
            I complement this operational foundation with practical work in
            Python, SQL, data analysis, React, Django REST Framework and PostgreSQL.
          </p>
          <p>
            My approach is service-oriented and methodical: understand the user’s
            issue, diagnose the cause, resolve or escalate appropriately, document
            the work, and look for ways to make the process more dependable.
          </p>
        </div>
        <div className="col-lg-5">
          <h3 className="facts-title">ICT Capability Highlights</h3>
          <div className="row g-3">
            {highlights.map((item) => (
              <div className="col-12" key={item.title}>
                <div className="card h-100 p-3">
                  <h5>{item.title}</h5>
                  <p className="mb-0">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <ul className="list-group mt-3">
            <li className="list-group-item">BSc Information Science (IT Specialization) — Technical University of Kenya</li>
            <li className="list-group-item">ICT Officer — Yarrow Company Limited</li>
            <li className="list-group-item">Based in Nairobi, Kenya</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
