import React, { useState } from "react";

const TodoList = ({ todos, toggleTodo, deleteTodo, addTodo, isDarkMode }) => {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim()) {
      addTodo(input);
      setInput("");
    }
  };

  return (
    <div
      className={`p-6 rounded-lg shadow-lg transition-colors duration-300 ${
        isDarkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800"
      }`}
    >
      <h1 className="text-3xl font-bold mb-6 text-center">Todo List</h1>

      <div
        className={`flex gap-4 mb-6 p-4 rounded-lg shadow-md transition-colors duration-300 ${
          isDarkMode ? "bg-gray-700" : "bg-gray-200"
        }`}
      >
        <input
          type="text"
          className={`border rounded-lg px-4 py-2 flex-grow focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ${
            isDarkMode ? "border-gray-600 bg-gray-600 text-white" : "border-gray-300 bg-white text-gray-800"
          }`}
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-300"
        >
          Add
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`flex justify-between items-center p-4 mb-2 border rounded-lg shadow-md transition-colors duration-300 ${
              todo.completed
                ? isDarkMode
                  ? "line-through text-gray-400"
                  : "line-through text-gray-500"
                : isDarkMode
                ? "text-white"
                : "text-gray-800"
            } ${
              todo.new
                ? isDarkMode
                  ? "bg-purple-800"
                  : "bg-purple-200"
                : isDarkMode
                ? "bg-gray-800"
                : "bg-white"
            }`}
          >
            <span
              onClick={() => toggleTodo(todo.id)}
              className="cursor-pointer hover:underline"
            >
              {todo.text}
            </span>
            <button
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
