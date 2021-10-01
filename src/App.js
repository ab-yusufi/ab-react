import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Template from "./projects/template/Template";

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/template" component={Template} />
      </Switch>
    </Router>
  );
}

export default App;
