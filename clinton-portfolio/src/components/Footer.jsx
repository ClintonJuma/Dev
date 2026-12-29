function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">CJ</span><span>Clinton Juma<span className="brand-period">.</span></span></a>
        <p>ICT support · Infrastructure · Digital solutions</p>
        <div className="footer-links">
          <a href="https://github.com/ClintonJuma" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="mailto:clintonjuma4400@gmail.com">Email ↗</a>
          <a href="#home">Back to top ↑</a>
        </div>
        <span className="footer-copy">© {new Date().getFullYear()} Clinton Nyamora Juma</span>
      </div>
    </footer>
  );
}

export default Footer;
