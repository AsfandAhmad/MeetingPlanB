const Footer = ({ onContactSubmit, contactState }) => {
  return (
    <footer id="contact" className="landing-footer">
      <div className="landing-wrap footer-grid">
        <div>
          <h3>AI Class Assistant</h3>
          <p>Meeting automation for modern online students.</p>
        </div>

        <div>
          <h4>Product</h4>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#dashboard-preview">Docs</a>
        </div>

        <div>
          <h4>Company</h4>
          <a href="#">About</a>
          <a href="#">Blog</a>
          <a href="#">Careers</a>
        </div>

        <form className="contact-form" onSubmit={onContactSubmit}>
          <h4>Contact</h4>
          <input name="name" placeholder="Name" required />
          <input type="email" name="email" placeholder="Email" required />
          <textarea name="message" rows="3" placeholder="Your message" required />
          <button className="btn primary" type="submit">
            Send Message
          </button>
          {contactState ? <small>{contactState}</small> : null}
        </form>
      </div>
      <div className="landing-wrap footer-bottom">
        <span>© {new Date().getFullYear()} AI Class Assistant</span>
        <a href="#">Privacy Policy</a>
      </div>
    </footer>
  );
};

export default Footer;
