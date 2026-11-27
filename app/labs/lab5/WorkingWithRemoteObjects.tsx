"use client"
import { useState } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;


const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;

export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
    id: 1, title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10", completed: false, score: 0,
  });

  const [module, setModule] = useState({
    id: 102,
    name: "ExpressJS HTTP Routing",
    description: "Send objects through Express HTTP routes",
    course: "5610"
  });

  return (<div>
    <h3> Remote Objects </h3>
     
    <h4>Modifyinging Properties</h4>
    <a id="wd-update-assignment-title"
      href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}>
      Update Title
    </a>
    <input id="wd-assignment-title" value={assignment.title}
      onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
    <a id="wd-update-assignment-score"
      href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}>
      Update Score
    </a>
    <input id="wd-assignment-score" type="number" value={assignment.score}
      onChange={(e) => setAssignment({ ...assignment, score: parseInt(e.target.value) })} />
    <a id="wd-update-assignment-completed"
      href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}>
      Update Completed
    </a>
    <input id="wd-assignment-completed" type="checkbox" checked={assignment.completed}
      onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />

    <h4>Retrieving Properties</h4>
    <a id="wd-retrieve-assignment-title"
      href={`${HTTP_SERVER}/lab5/assignment/title`}>
      Get Title
    </a>

    <h4>Retrieving Objects</h4>
    <a id="wd-retrieve-assignments"
      className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      href={`${HTTP_SERVER}/lab5/assignment`}>
      Get Assignment
    </a>

   
    <a id="wd-retrieve-module"
      className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      href={`${HTTP_SERVER}/lab5/module`}>
      Get Module
    </a>

    <a id="wd-retrieve-module-name"
      className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      href={`${HTTP_SERVER}/lab5/module/name`}>
      Get Module Name
    </a>

    <a id="wd-update-module-name"
      href={`${MODULE_API_URL}/name/${module.name}`}>
      Update Module Name
    </a>
    <input id="wd-module-name" value={module.name}
      onChange={(e) => setModule({ ...module, name: e.target.value })} />

    <a id="wd-update-module-desc"
      href={`${MODULE_API_URL}/desc/${module.description}`}>
      Update Module Description
    </a>
    <input id="wd-module-name" value={module.description}
      onChange={(e) => setModule({ ...module, description: e.target.value })} />


</div>);}

