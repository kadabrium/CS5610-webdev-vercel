"use client"
import { useState } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

const API = `${HTTP_SERVER}/lab5/todos`;
export default function WorkingWithRemoveArrays() {
  const [todo, setTodo] = useState({ id: "1", title: " ", description: " ", completed: false });

  return (<div>
    <h4>Filtering Array Items</h4>
    <a id="wd-retrieve-completed-todos" href={`${API}?completed=true`}>
      Get Completed Todos
    </a>

    <h4>Creating new Items in an Array</h4>
    <a id="wd-create-todo" href={`${API}/create`}>Create Todo</a>

    <h4>Retrieving an Item from an Array by ID</h4>
    <a id="wd-retrieve-todo-by-id" href={`${API}/${todo.id}`}>
      Get Todo by ID
    </a>
    <input id="wd-todo-id" value={todo.id}
      onChange={(e) => setTodo({ ...todo, id: e.target.value })} />

    <h4>Removing from an Array</h4>
    <a id="wd-remove-todo" href={`${API}/${todo.id}/delete`}>
      Remove Todo with ID = {todo.id}
    </a>

    <a href={`${API}/${todo.id}/title/${todo.title}`} id="wd-update-todo-title">
      Update Todo
    </a>
    <input value={todo.title} onChange={(e) => setTodo({ ...todo, title: e.target.value })} />

    <a href={`${API}/${todo.id}/description/${todo.title}`} id="wd-update-todo-desc">
      Describe Todo id = {todo.id}
    </a>
    <input value={todo.description} onChange={(e) => setTodo({ ...todo, description: e.target.value })} />

    <a href={`${API}/${todo.id}/completed/${todo.title}`} id="wd-update-todo-comp">
      Complete Todo id = {todo.id}
    </a>
    <input type="checkbox" value={todo.description} onChange={(e) => setTodo({ ...todo, completed: e.target.checked })} />

</div>);}
