import React, { useState, Fragment } from "react";
import "./GithubFinder.css";

import "bootstrap/dist/css/bootstrap.min.css";

//react-router
import {
  BrowserRouter as Router,
  Switch,
  Route,
  Link,
  useRouteMatch,
} from "react-router-dom";

//toast
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.min.css";

//firebase
import firebase from "firebase/app";
import "firebase/auth";

//components
import Home from "./pages/Home";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import PageNotFound from "./pages/PageNotFound";
import { UserContext } from "./context/UserContext";
import Footer from "./layout/Footer";
import Header from "./layout/Header";

import firebaseConfig from "./Config/firebaseConfig";
//init firebase
firebase.initializeApp(firebaseConfig);

const GithubFinder = ({ children }) => {
  const [user, setUser] = useState(null);
  return (
    <div className="gitContainer">
      <ToastContainer />
      <UserContext.Provider value={{ user, setUser }}>
        <Header />
        <Route exact path="/git-finder" component={Home} />
        <Route exact path="/git-finder/signin" component={Signin} />
        <Route exact path="/git-finder/signup" component={Signup} />
      </UserContext.Provider>
      <Footer />
    </div>
  );
};

export default GithubFinder;
