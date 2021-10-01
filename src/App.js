import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Template from "./projects/template/Template";
import TicTacToe from "./projects/tictactoe/TicTacToe";

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/" component={TicTacToe} />
        <Route path="/template" component={Template} />
        <Route path="/tictactoe" component={TicTacToe} />
      </Switch>
    </Router>
  );
}

export default App;
