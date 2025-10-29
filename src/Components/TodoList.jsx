import React, { useEffect, useState } from "react";
import { TodoServices } from "../services/todoServices";
import TodoItem from "./TodoItem";
import AddTodo from "./AddTodo";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);


  const fetchTodos = async () => {
    setLoading(true);
    try {
      const response = await TodoServices.getAllTodos();
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
      alert("Failed to fetch todos.");
    }
    setLoading(false);
  };


  const addTodo = async (newTodo) => {
    try {
      await TodoServices.createTodo(newTodo);
      fetchTodos();
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await TodoServices.deleteTodo(id);
      fetchTodos();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };


  const toggleTodo = async (todo) => {
    try {
      await TodoServices.updateTodo(todo.id, {
        ...todo,
        completed: !todo.completed,
      });
      fetchTodos();
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  if (loading) {
    return <p>Loading todos...</p>;
  }

  return (
    <div className="container ">
      <h1> Todo List</h1>
      <AddTodo onAdd={addTodo} />
      <ul>
        {todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onToggle={toggleTodo}
            />
          ))
        ) : (
          <p>No todos available</p>
        )}
      </ul>
    </div>
  );
};

export default TodoList;
