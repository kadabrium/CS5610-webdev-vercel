"use client";                     
import { useState } from "react";
//import { useParams } from "next/navigation";

const HTTP_SERVER: string|undefined = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function QueryParameters() {
  const [a, setA] = useState("34");  
  const [b, setB] = useState("23");

  return (<div id="wd-path-parameters">
    <h3>Query Parameters</h3>
    <input className="border rounded px-2 py-1" value={a}
            onChange={(e) => setA(e.target.value)} />
    <input className="border rounded px-2 py-1" value={b}
            onChange={(e) => setB(e.target.value)} />

    <a id="wd-query-parameter-add"
      className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
      Add {a} + {b}
    </a>
     
</div>);}

