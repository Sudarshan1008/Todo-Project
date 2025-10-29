import React from "react";

const TodoItem = ({ todo, onDelete, onToggle }) => {
  return (
    <ul className="list-group">
      <li className="item   ">
      <input
        type="checkbox" className="form-check-input m-3"
        checked={todo.completed}
        onChange={() => onToggle(todo)}
      />
      <span className={todo.completed ?  "completed" : "" }>{todo.title}</span>
      <button className="btn btn-danger btn-sm m-2" onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
    </ul>
    
  );
};

export default TodoItem;
