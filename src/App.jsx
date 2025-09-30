import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import TodoList from "./Components/TodoList";
import CursorTrail from "./Components/CursorTrail"; // Sparkling cursor

const App = () => {
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const addTodo = (todo) => {
    const newTodos = [
      ...todos,
      { id: Date.now(), text: todo, completed: false, new: true }
    ];
    setTodos(newTodos);
    setFilteredTodos(newTodos);

    setTimeout(() => {
      setTodos((prevTodos) =>
        prevTodos.map((t) =>
          t.id === newTodos[newTodos.length - 1].id ? { ...t, new: false } : t
        )
      );
      setFilteredTodos((prevFiltered) =>
        prevFiltered.map((t) =>
          t.id === newTodos[newTodos.length - 1].id ? { ...t, new: false } : t
        )
      );
    }, 3000);
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
    setFilteredTodos(updatedTodos);
  };

  const deleteTodo = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
    setFilteredTodos(updatedTodos);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark", !isDarkMode);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-blue-50 text-gray-800"
      }`}
    >
      <Navbar toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
      <div className="container mx-auto p-4">
        <TodoList
          todos={filteredTodos}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          addTodo={addTodo}
          isDarkMode={isDarkMode}
        />
      </div>
      <CursorTrail /> {/* Sparkling cursor trail */}
    </div>
  );
};

export default App;
