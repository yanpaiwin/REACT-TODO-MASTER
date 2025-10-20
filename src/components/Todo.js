import React, { useState } from 'react'

export default function Todo({todo,deleteTodo}) {
   
  let [isEdit,setisEdit]=useState(false);
  let [title,setTitle]=useState(todo.title);

  return (
    <li className="todo-item-container">
          <div className="todo-item">
            <input type="checkbox" />
            {!isEdit && <span onDoubleClick={()=>setisEdit(true)} className={`todo-item-label ${todo.completed ? 'line-through' : ''}`}>{todo.title}</span>}
            {isEdit && <input type="text" className="todo-item-input" value={title} />}
          </div>
          <button className="x-button" onClick={()=>deleteTodo(todo.id)}>
            <svg
              className="x-button-icon"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </li>
  )
}
