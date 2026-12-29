function Footer() {
  return (
    <footer className="portfolio-footer py-5 mt-5">
      <div className="container text-center">
        <h4 className="fw-bold">Clinton Nyamora Juma</h4>
        <p className="mt-3 mb-4">
          ICT support, infrastructure, data analytics and web development.
        </p>
        <div className="mb-4">
          <a href="https://github.com/ClintonJuma" target="_blank" rel="noopener noreferrer" className="text-light text-decoration-none me-4">GitHub</a>
          <a href="mailto:clintonjuma4400@gmail.com" className="text-light text-decoration-none">Email</a>
        </div>
        <hr className="border-secondary" />
        <p className="mb-0">© {new Date().getFullYear()} Clinton Nyamora Juma.</p>
      </div>
    </footer>
  );
}

export default Footer;
