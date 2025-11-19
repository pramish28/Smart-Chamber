// import { Link } from "react-router-dom";
// import "../styles/navbar.css";
// import logo from "../assets/hero-bg.png"
// const Navbar = () => {
//   return (
//     <header className="header">
//       <div className="logo">Smart Chamber</div>

//       <nav className="nav-links">
//         <Link to="/" className="nav-link">Home</Link>
//         <Link to="/questions" className="nav-link">Features</Link>
//         <Link to="/questions" className="nav-link">How It Works</Link>
//         <Link to="/questions" className="nav-link">Area of Law</Link>
//         <Link to="/questions" className="nav-link">Resources</Link>
//         <Link to="/questions" className="nav-link">About Us</Link>
//         <Link to="/questions" className="nav-link">Admin Reviews & Appeals</Link>
//       </nav>

//       <div className="auth-buttons">
//         <Link to="/login" className="btn-login">Login</Link>
//         <Link to="/signup" className="btn-signup">Sign Up</Link>
//       </div>
//     </header>
//   );
// };

// export default Navbar;


import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo">Smart Chamber</div>

      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/features" className="nav-link">Features</Link>
        <Link to="/how-it-works" className="nav-link">How It Works</Link>
        <Link to="/area-of-law" className="nav-link">Area of Law</Link>
        <Link to="/resources" className="nav-link">Resources</Link>
        <Link to="/about" className="nav-link">About Us</Link>
        <Link to="/reviews" className="nav-link">Admin Reviews</Link>
      </nav>

      <div className="auth-buttons">
        <Link to="/login" className="btn-login">Login</Link>
        <Link to="/signup" className="btn-signup">Sign Up</Link>
      </div>
    </header>
  );
};