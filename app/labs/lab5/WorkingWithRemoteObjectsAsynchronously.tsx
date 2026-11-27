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
  
}
