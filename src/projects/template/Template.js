import React, { Fragment } from "react";
import "./Template.css";
import Navbar from "./components/Navbar";
import Masthead from "./components/Masthead";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Copyright from "./components/Copyright";

const Template = () => {
  return (
    <Fragment>
      <Navbar />
      <Masthead />
      <Portfolio />
      <About />
      <Contact />
      <Footer />
      <Copyright />
    </Fragment>
  );
};

export default Template;
