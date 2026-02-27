import React from 'react';

function Example({ todos, deleteTodo }) {
  return (
    <div>
          <ul className="space-y-3 max-h-96 overflow-y-auto">
               {
                    todos.map((todo) => (
                         <li key={todo.id} className="w-full flex justify-between items-center px-2 py-2 border rounded-md">
                              <span className="text-lg sm:text-2xl break-words">{todo.text}</span>
                              <button onClick={() => deleteTodo(todo.id)} className="text-lg sm:text-2xl text-red-500 font-bold">X</button>
                         </li>
                    ))
               }
          </ul>
     </div>
  );
}

export default Example;