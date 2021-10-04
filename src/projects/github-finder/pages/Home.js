import React, { useState, useContext } from "react";
import Axios from "axios";

import {
  Row,
  Container,
  Col,
  Input,
  Button,
  InputGroup,
  InputGroupAddon,
  Spinner,
} from "reactstrap";

import "firebase/auth";
import UserCard from "../components/UserCard";
import Repos from "../components/Repos";
import { Redirect } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { toast } from "react-toastify";

const Home = () => {
  const context = useContext(UserContext);
  const [query, setQuery] = useState("");
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchDetails = async () => {
    setIsLoading(true);
    try {
      const { data } = await Axios.get(`https://api.github.com/users/${query}`);
      setUser(data);
      setIsLoading(false);
    } catch (eror) {
      toast("Not able to locate user", { type: "error" });
      setIsLoading(false);
    }
  };

  //PUt Anypage behind login
  if (!context.user?.uid) {
    return <Redirect to="/git-finder/signin" />;
  }

  return (
    <Container>
      <Row className=" mt-3">
        <Col md="5">
          <InputGroup>
            <Input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Github username"
            />
            <InputGroupAddon addonType="append">
              <Button onClick={fetchDetails} color="primary">
                Get User
              </Button>
            </InputGroupAddon>
          </InputGroup>
          {isLoading ? <Spinner color="white"></Spinner> : null}
          {user && !isLoading ? <UserCard user={user} /> : null}
        </Col>
        <Col md="7">{user ? <Repos repos_url={user.repos_url} /> : null}</Col>
      </Row>
    </Container>
  );
};

export default Home;
