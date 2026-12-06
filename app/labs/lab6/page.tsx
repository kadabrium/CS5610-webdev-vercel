import Users from "@/app/(kambaz)/account/users/page";
import Environment from "./Environment";
import HttpClient from "./HttpClient";
import MongoTodoListPage from "./MongoTodoListPage";

import { HTTP_SERVER as backend } from "@/lib/httpServer";
export default function Lab6() {
  return ( <div id="wd-lab6">
    <h2>Lab 6: MongoDB</h2>
    <a id="wd-welcome-link" href={backend}>
      Welcome
    </a>
    <Environment/>
    <h3>Lab 6 todos (Mongoose CRUD)</h3>
    <MongoTodoListPage/>
    <h3>Users</h3>
    <Users/>

</div>);}