// import "../styles/home.css";
// import heroImage from "../assets/hammer.jpg"; 
// const Home = () => {
//   return (
//     <>
//       {/* Big Banner Image Section */}
//       <section 
//         className="banner-image" 
//         style={{ backgroundImage: `url(${heroImage})` }}
//       >
//         {/* <div className="banner-overlay">
//           <h1>Welcome to Smart Chamber</h1>
//           <p>Protect your legacy with confidence</p>
//         </div> */}
//       </section>

//       {/* Hero Section */}
//       <section className="hero">
//         <div className="hero-content">
//           <h1>Protect Your Legacy With Confidence</h1>
//           <p>Create your will, power of attorney, and estate plan online in minutes. Secure, legal, and surprisingly simple.</p>
//           <button className="btn-primary">Get Started Free</button>
//         </div>
//       </section>

//       {/* Trust Badges */}
//       <section className="trust-badges">
//         <div className="trust-content">
//           <div className="trust-stats">
//             <div className="stat-item">
//               <div className="stat-number">250K+</div>
//               <div className="stat-label">Wills Created</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-number">4.9★</div>
//               <div className="stat-label">Customer Rating</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-number">100%</div>
//               <div className="stat-label">Legally Valid</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-number">24/7</div>
//               <div className="stat-label">Support Available</div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="features">
//         <div className="features-content">
//           <h2>Everything You Need For Peace of Mind</h2>
//           <div className="features-grid">
//             <div className="feature-card">
//               <div className="feature-icon">📝</div>
//               <h3>Legal Will</h3>
//               <p>Create a legally binding will in under 20 minutes. Cover all your assets and wishes with expert guidance.</p>
//             </div>
//             <div className="feature-card">
//               <div className="feature-icon">⚡</div>
//               <h3>Power of Attorney</h3>
//               <p>Appoint someone you trust to make decisions on your behalf if you're unable to do so.</p>
//             </div>
//             <div className="feature-card">
//               <div className="feature-icon">🏥</div>
//               <h3>Healthcare Directive</h3>
//               <p>Document your medical treatment preferences and ensure your wishes are respected.</p>
//             </div>
//             <div className="feature-card">
//               <div className="feature-icon">👨‍👩‍👧</div>
//               <h3>Guardianship</h3>
//               <p>Protect your children by nominating guardians and outlining your care preferences.</p>
//             </div>
//             <div className="feature-card">
//               <div className="feature-icon">🔒</div>
//               <h3>Secure Storage</h3>
//               <p>Your documents are encrypted and stored safely. Access them anytime, anywhere.</p>
//             </div>
//             <div className="feature-card">
//               <div className="feature-icon">💬</div>
//               <h3>Expert Support</h3>
//               <p>Get help from legal professionals whenever you need it. We're here to guide you.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* How It Works */}
//       <section className="how-it-works">
//         <div className="how-content">
//           <h2>Simple as 1, 2, 3</h2>
//           <div className="steps">
//             <div className="step">
//               <div className="step-number">1</div>
//               <h3>Answer Questions</h3>
//               <p>Our guided process asks simple questions about your wishes and circumstances.</p>
//             </div>
//             <div className="step">
//               <div className="step-number">2</div>
//               <h3>Review & Customize</h3>
//               <p>Review your documents and make any changes. Everything is written in plain English.</p>
//             </div>
//             <div className="step">
//               <div className="step-number">3</div>
//               <h3>Sign & Store</h3>
//               <p>Download, sign, and store your documents securely. Update them anytime for free.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="cta-section">
//         <div className="cta-content">
//           <h2>Ready to Get Started?</h2>
//           <p>Join thousands of families who have secured their future. Start creating your will today—it's free to begin.</p>
//           <button className="btn-cta">Create Your Will Now</button>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Home;


import { Link } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">✨</span>
            <span>Trusted by 10,000+ families</span>
          </div>
          <h1 className="hero-title">
            Create Your Legal Will in
            <span className="gradient-text"> 15 Minutes</span>
          </h1>
          <p className="hero-subtitle">
            Secure your family's future with legally valid wills, powers of attorney, 
            and estate planning documents. Simple, affordable, and attorney-reviewed.
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn-primary">
              Start Your Will for Free
              <span className="arrow">→</span>
            </Link>
            <Link to="/how-it-works" className="btn-secondary">
              <span className="play-icon">▶</span>
              Watch How It Works
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Wills Created</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">4.9/5</div>
              <div className="stat-label">Client Rating</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Legally Valid</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-icon">✓</div>
            <div className="card-text">
              <div className="card-title">Estate Planning</div>
              <div className="card-subtitle">Complete in minutes</div>
            </div>
          </div>
          <div className="floating-card card-2">
            <div className="card-icon">🔒</div>
            <div className="card-text">
              <div className="card-title">Bank-Level Security</div>
              <div className="card-subtitle">Your data is protected</div>
            </div>
          </div>
          <div className="floating-card card-3">
            <div className="card-icon">⚖️</div>
            <div className="card-text">
              <div className="card-title">Attorney Reviewed</div>
              <div className="card-subtitle">100% legally valid</div>
            </div>
          </div>
          <div className="hero-image-placeholder">
            <svg viewBox="0 0 400 400" className="hero-illustration">
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor: '#007BFF', stopOpacity: 1}} />
                  <stop offset="100%" style={{stopColor: '#00C6FF', stopOpacity: 1}} />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="150" fill="url(#grad1)" opacity="0.1"/>
              <circle cx="200" cy="200" r="100" fill="url(#grad1)" opacity="0.2"/>
              <path d="M 150 200 L 180 230 L 250 160" stroke="#007BFF" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust-section">
        <div className="trust-logos">
          <span className="trust-text">Trusted by leading organizations</span>
          <div className="logo-grid">
            <div className="trust-logo">Forbes</div>
            <div className="trust-logo">TechCrunch</div>
            <div className="trust-logo">The Guardian</div>
            <div className="trust-logo">Bloomberg</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <span className="section-badge">Why Choose Us</span>
          <h2 className="section-title">Everything You Need for Complete Estate Planning</h2>
          <p className="section-subtitle">
            Create legally binding documents in minutes with our simple, guided process
          </p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3 className="feature-title">Simple Guided Process</h3>
            <p className="feature-description">
              Answer a few simple questions and we'll create your personalized will. No legal jargon, just plain English.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3 className="feature-title">Complete in 15 Minutes</h3>
            <p className="feature-description">
              Our streamlined process means you can create a complete, legally valid will in just 15 minutes.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3 className="feature-title">Affordable Pricing</h3>
            <p className="feature-description">
              Starting at just $99, our plans are up to 90% cheaper than traditional lawyer fees.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3 className="feature-title">Secure & Private</h3>
            <p className="feature-description">
              Bank-level encryption keeps your information safe and secure. Your data is never shared.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👨‍⚖️</div>
            <h3 className="feature-title">Attorney Reviewed</h3>
            <p className="feature-description">
              All documents are reviewed by licensed attorneys to ensure legal validity in your state.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3 className="feature-title">Unlimited Updates</h3>
            <p className="feature-description">
              Life changes, and so should your will. Update your documents anytime at no extra cost.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="section-header">
          <span className="section-badge">Simple Process</span>
          <h2 className="section-title">Create Your Will in 3 Easy Steps</h2>
        </div>
        <div className="steps-container">
          <div className="step-card">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3 className="step-title">Answer Questions</h3>
              <p className="step-description">
                Tell us about your family, assets, and wishes through our simple questionnaire
              </p>
            </div>
          </div>
          <div className="step-connector"></div>
          <div className="step-card">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3 className="step-title">Review Your Will</h3>
              <p className="step-description">
                We generate your personalized will instantly. Review and make any changes you need
              </p>
            </div>
          </div>
          <div className="step-connector"></div>
          <div className="step-card">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3 className="step-title">Sign & Store</h3>
              <p className="step-description">
                Print, sign with witnesses, and store securely. Access anytime, update for free
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-header">
          <span className="section-badge">Customer Stories</span>
          <h2 className="section-title">Loved by Thousands of Families</h2>
        </div>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "Creating my will was so much easier than I expected. The process was straightforward 
              and I felt confident every step of the way. Highly recommend!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">SM</div>
              <div className="author-info">
                <div className="author-name">Sarah Mitchell</div>
                <div className="author-title">Small Business Owner</div>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "I've been putting off making a will for years. Smart Chamber made it so simple 
              that I completed it during my lunch break. Peace of mind achieved!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">JD</div>
              <div className="author-info">
                <div className="author-name">James Davis</div>
                <div className="author-title">Software Engineer</div>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-text">
              "As a parent, having a proper will was crucial but seemed overwhelming. This service 
              made it affordable and stress-free. Thank you!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">ER</div>
              <div className="author-info">
                <div className="author-name">Emily Rodriguez</div>
                <div className="author-title">Teacher & Mother of Two</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="section-header">
          <span className="section-badge">Simple Pricing</span>
          <h2 className="section-title">Choose Your Plan</h2>
          <p className="section-subtitle">One-time payment. No hidden fees. Unlimited updates.</p>
        </div>
        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-header">
              <h3 className="pricing-title">Individual</h3>
              <div className="pricing-price">
                <span className="price-currency">$</span>
                <span className="price-amount">99</span>
              </div>
              <p className="pricing-subtitle">Perfect for single individuals</p>
            </div>
            <ul className="pricing-features">
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Last Will & Testament</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Power of Attorney</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Living Will</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Unlimited Updates</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Secure Cloud Storage</span>
              </li>
            </ul>
            <Link to="/signup" className="pricing-button">Get Started</Link>
          </div>
          
          <div className="pricing-card featured">
            <div className="popular-badge">Most Popular</div>
            <div className="pricing-header">
              <h3 className="pricing-title">Couples</h3>
              <div className="pricing-price">
                <span className="price-currency">$</span>
                <span className="price-amount">149</span>
              </div>
              <p className="pricing-subtitle">Best for married couples</p>
            </div>
            <ul className="pricing-features">
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>2 Complete Will Packages</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Mirror Wills Option</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Power of Attorney (Both)</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Living Wills (Both)</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Unlimited Updates</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Priority Support</span>
              </li>
            </ul>
            <Link to="/signup" className="pricing-button">Get Started</Link>
          </div>
          
          <div className="pricing-card">
            <div className="pricing-header">
              <h3 className="pricing-title">Family</h3>
              <div className="pricing-price">
                <span className="price-currency">$</span>
                <span className="price-amount">199</span>
              </div>
              <p className="pricing-subtitle">Comprehensive family protection</p>
            </div>
            <ul className="pricing-features">
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Everything in Couples</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Guardian Designation</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Trust Setup Guidance</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Asset Protection Tips</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Lawyer Consultation (30 min)</span>
              </li>
              <li className="pricing-feature">
                <span className="feature-check">✓</span>
                <span>Premium Support</span>
              </li>
            </ul>
            <Link to="/signup" className="pricing-button">Get Started</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Protect Your Family's Future?</h2>
          <p className="cta-subtitle">
            Join thousands of families who have secured their legacy with Smart Chamber. 
            Get started today, risk-free.
          </p>
          <div className="cta-buttons">
            <Link to="/signup" className="btn-cta-primary">
              Create Your Will Now
              <span className="arrow">→</span>
            </Link>
            <Link to="/contact" className="btn-cta-secondary">Talk to an Expert</Link>
          </div>
          <div className="cta-guarantee">
            <span className="guarantee-icon">🛡️</span>
            <span>30-day money-back guarantee • No questions asked</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;