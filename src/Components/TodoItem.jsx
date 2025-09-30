import React from 'react';

const TodoItem = ({ todo, toggleTodo, deleteTodo }) => {
  return (
    <li
      className={`flex justify-between items-center p-2 border-b ${
        todo.completed ? 'line-through text-gray-500' : ''
      }`}
    >
      <span onClick={() => toggleTodo(todo.id)} className="cursor-pointer">
        {todo.text}
      </span>
      <button
        className="bg-red-500 text-white px-2 py-1 rounded"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </button>
    </li>
  );
};

export default TodoItem;