"use client"
import { useState, useEffect } from "react";
import { type TodoItem } from "./client";
import * as client from "./client";
import { FaTrash, FaPlusCircle, FaPencilAlt } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import { Todo } from "../lab4/zustand/todoStore";
import axios from "axios";


export default function WorkingWithRemoteArraysAsync() {
  let todos_: TodoItem[] = [];
  const [todos, setTodos] = useState(todos_);

  const fetchTodos = async () => {
    setTodos(await client.fetchTodos());
  };
  useEffect(() => { fetchTodos(); }, []);

  const removeTodo = async (todo: TodoItem) => {
    setTodos(await client.removeTodo(todo));
  };

  const createNewTodo = async () => {
    setTodos(await client.createNewTodo());
  };

  const postNewTodo = async () => {
    const newTodo = await client.postNewTodo({
      title: "New Posted Todo",
      completed: false,
    });
    setTodos([...todos, newTodo]);
  };

  const [errorMessage, setErrorMessage] = useState("");
  const deleteTodo = async (todo: TodoItem) => {
    try {
      await client.deleteTodo(todo);
      setTodos(todos.filter((t) => t.id !== todo.id));
    } catch (error) {
      if (axios.isAxiosError<{message: string}>(error)) {
        setErrorMessage(error.response?.data?.message ?? error.message);
      } 
      else {
        setErrorMessage("Unknown error");
      }
    }
  };

  const editTodo = (todo: TodoItem) => {
    setTodos(todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t)));
  };
  const updateTodo = async (todo: TodoItem) => {
    await client.updateTodo(todo);
    setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
  };

  return (<div>
    <ul>
    {todos.map((todo) => (
      <li key={todo.id}>
        <input type="checkbox" defaultChecked={todo.completed} />
        <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>

        <FaPencilAlt onClick={() => editTodo(todo)} className="cursor-pointer text-blue-600" />
        <input type="checkbox" checked={todo.completed}
          onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })} />

        <FaTrash onClick={() => removeTodo(todo)} id="wd-remove-todo"
          className="cursor-pointer text-red-600" />
        
        <TiDelete onClick={() => deleteTodo(todo)} id="wd-delete-todo"
          className="cursor-pointer text-2xl text-red-600" />
        
      </li>
    ))}
    </ul>

    <FaPlusCircle onClick={createNewTodo} id="wd-create-todo"
      className="cursor-pointer text-green-600" />
    
    <FaPlusCircle onClick={postNewTodo} id="wd-post-todo"
      className="cursor-pointer text-blue-600" />
    
    {errorMessage && (
      <p id="wd-todo-error-message" className="rounded bg-red-100 px-3 py-2 text-red-800">
        {errorMessage}
      </p>
    )}

</div>);}

