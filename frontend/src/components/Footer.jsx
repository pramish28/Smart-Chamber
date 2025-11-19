// import "../styles/footer.css";

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <div className="footer-content">
//         <div className="footer-section">
//           <h4>Product</h4>
//           <ul>
//             <li><a href="#">Will</a></li>
//             <li><a href="#">Power of Attorney</a></li>
//             <li><a href="#">Healthcare Directive</a></li>
//             <li><a href="#">Pricing</a></li>
//           </ul>
//         </div>
//         <div className="footer-section">
//           <h4>Company</h4>
//           <ul>
//             <li><a href="#">About Us</a></li>
//             <li><a href="#">Our Team</a></li>
//             <li><a href="#">Careers</a></li>
//             <li><a href="#">Press</a></li>
//           </ul>
//         </div>
//         <div className="footer-section">
//           <h4>Resources</h4>
//           <ul>
//             <li><a href="#">Help Center</a></li>
//             <li><a href="#">Blog</a></li>
//             <li><a href="#">Legal Guides</a></li>
//             <li><a href="#">FAQs</a></li>
//           </ul>
//         </div>
//         <div className="footer-section">
//           <h4>Legal</h4>
//           <ul>
//             <li><a href="#">Privacy Policy</a></li>
//             <li><a href="#">Terms of Service</a></li>
//             <li><a href="#">Cookie Policy</a></li>
//           </ul>
//         </div>
//       </div>
//       <div className="footer-bottom">
//         © 2024 Smart Chamber. All rights reserved. Protecting families with secure, legal estate planning.
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import "../styles/footer.css";

const Footer = () => {
  return (
    <div className="footer-wrapper">
      <footer className="footer-main">
        <div className="footer-content">

          {/* Top Section */}
          <div className="footer-top">
            {/* Brand */}
            <div className="footer-brand">
              <h2 className="brand-name">Smart Chamber</h2>
              <p className="brand-tagline">
                Making wills simple, affordable and accessible for everyone.
                Secure your family's future today.
              </p>

              {/* Social Links */}
              <div className="social-links">
                <a href="#" className="social-icon">f</a>
                <a href="#" className="social-icon">𝕏</a>
                <a href="#" className="social-icon">in</a>
                <a href="#" className="social-icon">📷</a>
              </div>
            </div>

            {/* CTA */}
            <div className="footer-cta">
              <p className="cta-text">Ready to get started?</p>
              <a href="#" className="cta-button">Create Your Will</a>
            </div>
          </div>

          {/* Grid Section */}
          <div className="footer-grid">
            <div className="footer-column">
              <h3>Product</h3>
              <ul className="footer-links">
                <li><a href="#">Online Wills</a></li>
                <li><a href="#">Estate Planning</a></li>
                <li><a href="#">Power of Attorney</a></li>
                <li><a href="#">Pricing</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Resources</h3>
              <ul className="footer-links">
                <li><a href="#">How It Works</a></li>
                <li><a href="#">Guides & Articles</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Blog</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Company</h3>
              <ul className="footer-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Reviews</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3>Support</h3>
              <ul className="footer-links">
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Lawyer Support</a></li>
                <li><a href="#">Partnerships</a></li>
              </ul>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="trust-badges">
            <div className="badge">
              <span className="badge-icon">✓</span> Legally Valid
            </div>
            <div className="badge">
              <span className="badge-icon">🔒</span> Bank-Level Security
            </div>
            <div className="badge">
              <span className="badge-icon">⭐</span> 5000+ Happy Customers
            </div>
          </div>

        </div>
      </footer>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="copyright">
            © 2024 Smart Chamber. All rights reserved.
          </p>

          <ul className="footer-bottom-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Security</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
