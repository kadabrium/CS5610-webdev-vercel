"use client"
import { useEffect, useState } from "react";
import * as client from "./client";

export default function Environment() {
  const [status, setStatus] = useState(null);

  const _getStatus = async()=> {
    setStatus(await client.getStatus());
  };
  useEffect(() => { _getStatus(); }, []);

  const [showStat, setShowStat] = useState(false);
  
  return (<div id="wd-lab6-environment">
    <h4>Environment</h4>
    <button className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white" onClick={()=>setShowStat(!showStat)}>
      Read connection status</button>
    {showStat && <>{JSON.stringify(status)}</>}
      
</div>);}