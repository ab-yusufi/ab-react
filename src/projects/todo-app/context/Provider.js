import React, { useEffect, useReducer } from "react";
import { TodoContext } from "./TodoContext";
import todoReducer from "./reducer";

export const TodoProvider = ({ children }) => {
  const localTodos = localStorage.getItem("myTodos");
  let initialState = [];
  if (localTodos) {
    initialState = JSON.parse(localTodos);
  }
  const [todos, dispatch] = useReducer(todoReducer, initialState);
  useEffect(() => {
    localStorage.setItem("myTodos", JSON.stringify(todos));
  }, [todos]);
  return (
    <TodoContext.Provider value={{ todos, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
};
