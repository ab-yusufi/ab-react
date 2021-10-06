import React, { useState, Fragment } from "react";
import Icon from "./components/Icon";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Card, CardBody, Container, Button, Col, Row } from "reactstrap";
import "bootstrap/dist/css/bootstrap.css";
import "./TicTacToe.css";

const itemArray = new Array(9).fill("empty");

const TicTacToe = () => {
  const [isCross, setIsCross] = useState(false);
  const [winMessage, setWinMessage] = useState("");
  const [winners, setWinners] = useState([]);
  const reloadGame = () => {
    setIsCross(false);
    setWinMessage("");
    setWinners([]);
    itemArray.fill("empty", 0, 9);
  };

  const checkIsWinner = () => {
    //  checking  winner of the game
    if (
      itemArray[0] === itemArray[1] &&
      itemArray[0] === itemArray[2] &&
      itemArray[0] !== "empty"
    ) {
      setWinMessage(`${itemArray[0]} won`);
      setWinners([0, 1, 2]);
    } else if (
      itemArray[3] !== "empty" &&
      itemArray[3] === itemArray[4] &&
      itemArray[4] === itemArray[5]
    ) {
      setWinMessage(`${itemArray[3]} won`);
      setWinners([3, 4, 5]);
    } else if (
      itemArray[6] !== "empty" &&
      itemArray[6] === itemArray[7] &&
      itemArray[7] === itemArray[8]
    ) {
      setWinMessage(`${itemArray[6]} won`);
      setWinners([6, 7, 8]);
    } else if (
      itemArray[0] !== "empty" &&
      itemArray[0] === itemArray[3] &&
      itemArray[3] === itemArray[6]
    ) {
      setWinMessage(`${itemArray[0]} won`);
      setWinners([0, 3, 6]);
    } else if (
      itemArray[1] !== "empty" &&
      itemArray[1] === itemArray[4] &&
      itemArray[4] === itemArray[7]
    ) {
      setWinMessage(`${itemArray[1]} won`);
      setWinners([1, 4, 7]);
    } else if (
      itemArray[2] !== "empty" &&
      itemArray[2] === itemArray[5] &&
      itemArray[5] === itemArray[8]
    ) {
      setWinMessage(`${itemArray[2]} won`);
      setWinners([2, 5, 8]);
    } else if (
      itemArray[0] !== "empty" &&
      itemArray[0] === itemArray[4] &&
      itemArray[4] === itemArray[8]
    ) {
      setWinMessage(`${itemArray[0]} won`);
      setWinners([0, 4, 8]);
    } else if (
      itemArray[2] !== "empty" &&
      itemArray[2] === itemArray[4] &&
      itemArray[4] === itemArray[6]
    ) {
      setWinMessage(`${itemArray[2]} won`);
      setWinners([2, 4, 6]);
    } else if (!itemArray.includes("empty")) {
      setWinMessage(`It's A Draw`);
    }
  };

  const changeItem = (itemNumber) => {
    if (winMessage) {
      return toast(winMessage, { type: "success" });
    }

    if (itemArray[itemNumber] === "empty") {
      itemArray[itemNumber] = isCross ? "cross" : "circle";
      setIsCross(!isCross);
    } else {
      return toast("already filled", { type: "error" });
    }

    checkIsWinner();
  };

  return (
    <div className="tMainContainer">
      <Container className="tSubContainer">
        <ToastContainer position="bottom-center" />
        <Row>
          <Col>
            {winMessage ? (
              <div className="mb-2 mt-2">
                <h1 className="text-success text-uppercase text-center">
                  {winMessage}
                </h1>
                <Button
                  color="info"
                  block
                  onClick={reloadGame}
                  className="center"
                >
                  Reload the game
                </Button>
              </div>
            ) : (
              <h1 className="text-center text-primary mb-3 display-3">
                {isCross ? (
                  <Icon name={"cross"} className="tIcon" />
                ) : (
                  <Icon name={"circle"} className="tIcon" />
                )}
              </h1>
            )}
            <div className="gridContainer">
              <div className="grid">
                {itemArray.map((item, index) => (
                  <Card
                    onClick={() => changeItem(index)}
                    className={
                      winners.includes(index)
                        ? "tCard bg-success"
                        : "tCard bg-warning"
                    }
                    key={index}
                  >
                    <CardBody className="box">
                      <h3
                        className={
                          winners.includes(index) ? "text-white" : "text-dark"
                        }
                      >
                        <Icon name={item} className="tIcon" />
                      </h3>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default TicTacToe;
