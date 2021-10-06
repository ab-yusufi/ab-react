import React, { useReducer, useEffect, Fragment } from "react";

import { Container } from "reactstrap";

// react-router-dom3
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

// react toastify stuffs
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// bootstrap css
import "bootstrap/dist/css/bootstrap.min.css";
import "./ContactApp.css";

// firebase stuffs
//DONE import firebase config and firebase database
import { firebaseConfig } from "./utils/config";
import firebase from "firebase/app";
import "firebase/database";
import "firebase/storage";

// components
import AddContact from "./pages/AddContact";
import Contacts from "./pages/Contacts";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import ViewContact from "./pages/ViewContact";

// context api stuffs
// DONE  import reducers and contexts
import reducer from "./context/reducer";
import { ContactContext } from "./context/Context";
import { SET_CONTACT, SET_LOADING } from "./context/action.types";

//initlizeing firebase app with the firebase config which are in ./utils/firebaseConfig
//:DONE  initialize FIREBASE
export const contactFirebase = firebase.initializeApp(
  firebaseConfig,
  "secondary"
);

// first state to provide in react reducer
const initialState = {
  contacts: [],
  contact: {},
  contactToUpdate: null,
  contactToUpdateKey: null,
  isLoading: false,
};

const ContactApp = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // will get contacts from firebase and set it on state contacts array
  const getContacts = async () => {
    //  load existing data
    dispatch({
      type: SET_LOADING,
      payload: true,
    });

    const contactsRef = await contactFirebase.database().ref("/contacts");
    contactsRef.on("value", (snapshot) => {
      dispatch({
        type: SET_CONTACT,
        payload: snapshot.val(),
      });
      dispatch({
        type: SET_LOADING,
        payload: false,
      });
    });
  };

  // getting contact  when component did mount
  useEffect(() => {
    getContacts();
  }, []);

  return (
    <Fragment className="contactContainer">
      <Router>
        <ContactContext.Provider value={{ state, dispatch }}>
          <ToastContainer />
          <Header />
          <Container>
            <Switch>
              <Route exact path="/contact" component={Contacts} />
              <Route exact path="/contact/add" component={AddContact} />
              <Route exact path="/contact/view" component={ViewContact} />
            </Switch>
          </Container>
          <Footer />
        </ContactContext.Provider>
      </Router>
    </Fragment>
  );
};

export default ContactApp;
