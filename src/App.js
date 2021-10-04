import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Template from "./projects/template/Template";
import TicTacToe from "./projects/tictactoe/TicTacToe";
import TodoApp from "./projects/todo-app/TodoApp";

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={TicTacToe} />
        <Route exact path="/template" component={Template} />
        <Route exact path="/tictactoe" component={TicTacToe} />
        <Route exact path="/todoapp" component={TodoApp} />
      </Switch>
    </Router>
  );
}

export default App;
