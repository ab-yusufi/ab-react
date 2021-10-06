import React, { Fragment } from "react";
import "./Template.css";
import Navbar from "./layouts/Navbar";
import Masthead from "./layouts/Masthead";
import Portfolio from "./layouts/Portfolio";
import About from "./layouts/About";
import Contact from "./layouts/Contact";
import Footer from "./layouts/Footer";
import Copyright from "./layouts/Copyright";
import PortfolioModal from "./layouts/PortfolioModal";

const Template = () => {
  return (
    <div className="tempContainer">
      <Navbar />
      <Masthead />
      <Portfolio />
      <About />
      <Contact />
      <Footer />
      <Copyright />
      <PortfolioModal />
    </div>
  );
};

export default Template;
