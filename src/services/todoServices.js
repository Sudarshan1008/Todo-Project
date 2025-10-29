import axios from "axios";

export class TodoServices{

  static  base_URL="http://localhost:8000";

  static getAllTodos() {
    return axios.get(`${this.base_URL}/todo`);
    
  }

  static createTodo(todo) {
    return axios.post(`${this.base_URL}/todo`, todo);
  }

  static updateTodo(id, updatedTodo) {
    return axios.put(`${this.base_URL}/todo/${id}`, updatedTodo);
  }

  static deleteTodo(id) {
    return axios.delete(`${this.base_URL}/todo/${id}`);
  }

}