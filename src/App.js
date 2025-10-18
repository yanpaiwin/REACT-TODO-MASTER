import "./reset.css";
import "./App.css";
import TodoForm from "./components/TodoForm.js";
import TodoList from "./components/TodoList.js";
import CheckAllAndRemaining from "./components/CheckAllAndRemaining.js";
import TodoFilters from "./components/TodoFilters.js";
import ClearCompletedBtn from "./components/ClearCompletedBtn.js";
import { useEffect, useState } from "react";

function App() {

  useEffect(() => {
    fetch('http://localhost:3001/todos')
    .then(response=>response.json())
    .then(todos=>{
      console.log(todos)
    })
  }, []);

  return (
    <div className="todo-app-container">
      <div className="todo-app">
        <h2>Todo App</h2>

        <TodoForm />

        <TodoList />

        <CheckAllAndRemaining />

        <div className="other-buttons-container">
          <TodoFilters />

          <ClearCompletedBtn />
        
        </div>
      </div>
    </div>
  );
}

export default App;
