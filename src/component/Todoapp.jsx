import React, { useState } from "react";
import Example from "./Example";

function Todoapp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
     <div className="w-full h-screen flex justify-center items-center bg-gray-100 p-2">
          <div className="w-full max-w-md bg-white p-5 rounded-lg shadow-lg">
               <h1 className="text-2xl font-bold text-center mb-4">Todo List</h1>
               <div className="flex flex-col sm:flex-row gap-2 mb-4">
                    <input type="text" value={task} onChange={(e) => setTask(e.target.value)} placeholder="Enter a task" className="flex-1 border px-3 py-2 rounded w-full sm:w-auto"/>
                    <button onClick={addTodo} className="bg-blue-500 text-white px-4 py-2 rounded w-full sm:w-auto"> Add</button>
               </div>
                <Example todos={todos} deleteTodo={deleteTodo} />
          </div>
    </div>
  );
}

export default Todoapp;