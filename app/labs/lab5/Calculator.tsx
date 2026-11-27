"use client";                     
import { useState, useEffect } from "react";
import * as client from "./client";

// route::GET returns response
// client::fetch call fetch() on path containing route
// page calls client::fetch

export default function CalculatorNextWebApiClient() {

  const [A, setA] = useState(1);
  const [B, setB] = useState(2);
  const [op, setOp] = useState("add");
  const [result, setResult] = useState<number|null>(null);

  const getFromFetchCalc = () => {
    client.fetchCalc(A, B, op).then((result) => {
      setResult(result);
    });
  };

  return (<div id="wd-lab5-next-calculator" className="p-2">
    <h3>Calculator (Next.js Web API)</h3>
    <label htmlFor="a-input" className="mr-2">A:</label>
    <input placeholder="A" id="a-input" className="mb-2 rounded border border-neutral-300 px-2 py-1" type="number" value={A}
      onChange={(e) => { setA(Number(e.target.value)) }}/><br/>
    
    <label htmlFor="b-input" className="mr-2">B:</label>
    <input placeholder="B" id="b-input" className="mb-2 rounded border border-neutral-300 px-2 py-1" type="number" value={B}
      onChange={(e) => { setB(Number(e.target.value)) }}/><br/>
    
    <label htmlFor="operation-select" className="mr-2">Operation:</label>
    <select id="operation-select" className="mb-2 rounded border border-neutral-300 px-2 py-1" value={op}
      onChange={(e) => { setOp(e.target.value) }}>
    <option value="add">+</option> <option value="subtract">-</option>
    <option value="multiply">*</option> <option value="divide">÷</option></select><br/>
    
    <button type="button" className="mt-2 rounded bg-blue-600 px-4 py-1.5 text-white disabled:opacity-50" onClick={getFromFetchCalc}>
      Calculate</button><br/>
    {result !== null && <p>Result: {result}</p>}
    
</div>);}