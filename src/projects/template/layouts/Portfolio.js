import React from "react";
import {
  Cabin,
  Safe,
  Cake,
  Circus,
  Game,
  Submarine,
} from "../assets/portfolio";
import PortfolioCard from "../components/PortfolioCard";
const Portfolio = () => {
  return (
    <section className="page-section portfolio" id="portfolio">
      <div className="container">
        <h2 className="page-section-heading text-center text-uppercase text-secondary mb-0">
          Portfolio
        </h2>
        <div className="divider-custom">
          <div className="divider-custom-line"></div>
          <div className="divider-custom-icon">
            <i className="fas fa-star"></i>
          </div>
          <div className="divider-custom-line"></div>
        </div>
        <div className="row justify-content-center">
          <PortfolioCard image={Cabin} />
          <PortfolioCard image={Cake} />
          <PortfolioCard image={Circus} />
          <PortfolioCard image={Game} />
          <PortfolioCard image={Safe} />
          <PortfolioCard image={Submarine} />
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
