import React from "react";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
