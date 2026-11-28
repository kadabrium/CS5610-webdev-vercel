"use client"
import { useState, useEffect } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously() {
  const [assignment, setAssignment] = useState({title: "", desc: "", date: "", completed: false});
  

  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  useEffect(() => { fetchAssignment(); }, []);

  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };

  /*const updateDesc = async () => {
    setAssignment(await client.updateTitle(assignment.desc));
  };*/
  return (<div className="book-live-demo book-live-demo-styled">
    <div id="wd-asynchronous-objects">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <input className="mb-2 block w-full max-w-md rounded border border-neutral-300 px-2 py-1" value=""
        onChange={(e) => setAssignment({...assignment, title: e.target.value}) }/>

      <textarea className="mb-2 block w-full max-w-md rounded border border-neutral-300 px-2 py-1" rows={3}></textarea>

      <input className="mb-2 block rounded border border-neutral-300 px-2 py-1" type="date" value=""/>

      <label className="mb-2 flex items-center gap-2"><input type="checkbox"/>Completed</label>

      <button type="button" className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={() => updateTitle()}>Update Title</button>
      </div></div>);}
