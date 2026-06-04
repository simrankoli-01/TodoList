import React, { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

const TodoItems = ({ todo }) => {
  const [isTodoEditable, setisTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const { Deletetodo, Updatetodo, ToggleCompleted } = useTodo();

  const editTodo = () => {
    Updatetodo(todo.id, { ...todo, todo: todoMsg });
    setisTodoEditable(false);
  };

  const toggleComplete = () => {
    ToggleCompleted(todo.id);
  };

  return (
    <div
      className={`flex border border-pink-300 rounded-2xl px-3 py-1.5 gap-x-3 duration-300 text-black ${
        todo.completed ? "bg-pink-200" : "bg-pink-100"
      }`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={toggleComplete}
        className="cursor-pointer"
      />
      <input
        type="text"
        className={`outline-none text-pink-800 w-full bg-transparent rounded-lg px-2 ${
          todo.completed ? "line-through" : ""
        }`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />
      <button
      className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50 cursor-pointer"
        onClick={() => {
          if(todo.completed) return

          if(isTodoEditable){
            editTodo()
          } else setisTodoEditable((prev) => !prev)
        }}
        disabled={todo.completed}
      >
        {isTodoEditable ? "✔️" : "✏️"} 
      </button>

      <button className="inline-flex h-8 w-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 cursor-pointer"
      onClick={() => Deletetodo(todo.id)}
      >
        ❌
      </button>
    </div>
  );
};

export default TodoItems;
