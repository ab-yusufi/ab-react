import React from "react";
import "./Project.css";
import { Link } from "react-router-dom";

const Projects = () => {
  return (
    <div className="proContainer text-center d-flex justify-content-center align-items-center flex-column">
      <Link to="/tictactoe">
        <h3>TicTacToe</h3>
      </Link>
      <Link to="/template">
        <h3>Bootstrap Template</h3>
      </Link>
      <Link to="/todoapp">
        <h3>Todo App with Context API and localStorage</h3>
      </Link>
      <Link to="/git-finder">
        <h3>Github Finder with Firebase Auth</h3>
      </Link>
      <Link to="/contact">
        <h3>Contact App with Firebase Storage</h3>
      </Link>
      <Link to="/newzzy">
        <h3>Newzzy - A News App with newsapi</h3>
      </Link>
    </div>
  );
};

export default Projects;
