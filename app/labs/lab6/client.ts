import axios from "axios";
import { HTTP_SERVER } from "@/lib/httpServer";

const TODOS_API = `${HTTP_SERVER}/lab6/todos`;

export const getStatus = async () => {
  const res = await axios.get(`${HTTP_SERVER}/lab6/status`);
  return res.data;
}

export type TodoItem = {
  _id: string;
  id: number;
  title?: string;
  completed?: boolean;
  description?: string
};

export const fetchTodos = async () => {
  const response = await axios.get(TODOS_API);
  return response.data;
};

export const fetchCompleted = async () => {
  const response = await axios.get(`${TODOS_API}/completed`);
  return response.data;
};

export const removeTodo = async (todo: TodoItem) => {
  const response = await axios.delete(`${TODOS_API}/${todo._id}`);
  return response.data;
};


/*export const createNewTodo = async () => {
  const response = await axios.post(`${TODOS_API}/create`);
  return response.data;
};*/

export const postNewTodo = async (todo: Omit<TodoItem, "_id"|"id">) => {
  const response = await axios.post(TODOS_API, todo);
  return response.data;
};


export const toggleCompleted = async (todo: TodoItem) => {
  const response = await axios.patch(`${TODOS_API}/${todo._id}/toggle`);
  return response.data;
};

// general update placeholder (no edit field in page)
export const updateTodo = async (todo: TodoItem) => {
  const response = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return response.data;
};