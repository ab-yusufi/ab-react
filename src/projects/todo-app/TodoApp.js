import React, { useReducer, useEffect, Fragment } from "react";
import { Container } from "reactstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import { TodoContext } from "./context/TodoContext";
import { TodoProvider } from "./context/Provider";
import todoReducer from "./context/reducer";
import TodoForm from "./Components/TodoForm";
import Todos from "./Components/Todos";
import "./TodoApp.css";

const TodoApp = () => {
  const localTodos = localStorage.getItem("myTodos");
  const initialState = JSON.parse(localTodos);
  const [todos, dispatch] = useReducer(todoReducer, initialState);

  useEffect(() => {
    localStorage.setItem("myTodos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="todoContainer">
      <TodoProvider>
        <Container fluid>
          <h1>Todo App with Context API and LocalStorage</h1>
          <TodoForm />
          <Todos />
        </Container>
      </TodoProvider>
    </div>
  );
};

export default TodoApp;
