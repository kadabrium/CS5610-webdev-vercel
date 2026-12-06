"use client"
import { useState, useEffect } from "react";
import { type TodoItem } from "./client";
import * as client from "./client";
import { FaTrash, FaPlusCircle, FaPencilAlt } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import axios from "axios";


export default function MongoTodoListPage() {
  let todos_: TodoItem[] = [];
  const [todos, setTodos] = useState(todos_);
  
  const [title, setTitle] = useState("New Todo");

  const [showing, setShowing] = useState<TodoItem|null>(null);

  const fetchTodos = async () => {
    setTodos(await client.fetchTodos());
  };
  //useEffect(() => { fetchTodos(); }, []);

  const fetchCompleted = async () => {
    setTodos(await client.fetchCompleted());
  };


  const postNewTodo = async () => {
    const newTodos = await client.postNewTodo({
      title: title,
      completed: false,
    });
    setTodos(newTodos);
  };

  const [errorMessage, setErrorMessage] = useState("");
  const deleteTodo = async (todo: TodoItem) => {
    try {
      await client.removeTodo(todo);
      await fetchTodos(); // back to the full list, even if Find Completed was showing
    } catch (error) {
      if (axios.isAxiosError<{message: string}>(error)) {
        setErrorMessage(error.response?.data?.message ?? error.message);
      } 
      else {
        setErrorMessage("Unknown error");
      }
    }
  };

  const updateTodo = async (todo: TodoItem) => {
    await client.toggleCompleted(todo);
    setTodos(todos.map((t) => (t._id === todo._id ? { ...t, completed: !t.completed } : t)));
  };

  const postExample = async () => {
    setTodos(await client.postNewTodo({
      title: "Post example", 
      "description": "General post route",
      completed: false
    }));
  }

  return (<div>
    <button id="wd-lab6-fetch-todos" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white" 
      onClick={fetchTodos}>Find All</button>
    <button id="wd-lab6-fetch-completed" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white" 
      onClick={fetchCompleted}>Find Completed</button>
    <button id="wd-post-todo" className="rounded bg-green-600 px-3 py-1.5 text-sm text-white" 
      onClick={postNewTodo}>Create</button><br/>
    <input type="text" defaultValue="New Todo" onChange={(e)=> {setTitle(e.target.value)}}/>

    <ul>
    {todos.map((todo) => (
      <li className="mb-1 flex flex-wrap gap-2 rounded border border-neutral-200 px-2 py-1" key={todo._id}>

        <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>

        <input type="checkbox" checked={todo.completed}
          onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })} />
        
        <button className="rounded bg-neutral-200 px-2 py-0.5 text-xs" onClick={()=> setShowing(todo)}>
          By id</button>

        <button onClick={() => deleteTodo(todo)} id="wd-delete-todo"
          className="rounded bg-red-200 px-2 py-0.5 text-xs">Delete</button>
        
      </li>
    ))}
    </ul>
    {showing? <p> { JSON.stringify(showing) }</p> : <></>}

    <button id="wd-lab6-post-test" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white" 
      onClick={postExample}>Post</button>
    {errorMessage && (
      <p id="wd-todo-error-message" className="rounded bg-red-100 px-3 py-2 text-red-800">
        {errorMessage}
      </p>
    )}

</div>);}

