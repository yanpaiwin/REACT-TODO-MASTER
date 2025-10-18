import React, { useState } from "react";

export default function TodoForm() {

  let [title,setTitle]=useState('');

  return (
    <form action="#">
      {title}
      <input
        type="text"
        className="todo-input"
        placeholder="What do you need to do?"
        onChange={e=>setTitle(e.target.value)}
        value={title}      
      />
    </form>
  );
}
