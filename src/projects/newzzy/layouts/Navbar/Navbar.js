import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ category, setCategory }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <Link className="navbar-brand" to="/newzzy">
        Newzzy
      </Link>
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
          <li
            className={"nav-item " + (category === "general" ? "active" : "")}
            onClick={() => setCategory("general")}
          >
            <Link className="nav-link" to="/newzzy/general">
              General
            </Link>
          </li>
          <li
            className={
              "nav-item " + (category === "technology" ? "active" : "")
            }
            onClick={() => setCategory("technology")}
          >
            <Link className="nav-link" to="/newzzy/tech">
              Tech
            </Link>
          </li>
          <li
            className={"nav-item " + (category === "business" ? "active" : "")}
            onClick={() => setCategory("business")}
          >
            <Link className="nav-link" to="/newzzy/business">
              Business
            </Link>
          </li>
          <li
            className={"nav-item " + (category === "science" ? "active" : "")}
            onClick={() => setCategory("science")}
          >
            <Link className="nav-link" to="/newzzy/science">
              Science
            </Link>
          </li>
          <li
            className={"nav-item " + (category === "health" ? "active" : "")}
            onClick={() => setCategory("health")}
          >
            <Link className="nav-link" to="/newzzy/health">
              Health
            </Link>
          </li>
          <li
            className={"nav-item " + (category === "sports" ? "active" : "")}
            onClick={() => setCategory("sports")}
          >
            <Link className="nav-link" to="/newzzy/sports">
              Sports
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
