import CalculatorNextWebApiClient from "./Calculator";
import Environment from "./Environment";
import HelloRoute from "./HelloRoute";
import HttpClient from "./HttpClient";
import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
import WorkingWithRemoteArraysAsync from "./WorkingWithRemoteArraysAsync";
import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteObjectsAsynchronously from "./WorkingWithRemoteObjectsAsynchronously";

const backend = process.env.NEXT_PUBLIC_HTTP_SERVER;
export default function Lab5() {
  return ( <div id="wd-lab5">
      <h2>Lab 5: Express.js backend</h2>
      <a id="wd-welcome-link" href={backend}>
        Welcome
      </a>
      <PathParameters/>
      <QueryParameters/>
      <Environment/>
      <HttpClient/>
      <WorkingWithRemoteObjects/>
      {/*<WorkingWithRemoteObjectsAsynchronously/>*/}
      <WorkingWithRemoteArrays/>
      <WorkingWithRemoteArraysAsync/>
      <HelloRoute/>
      <CalculatorNextWebApiClient/>
</div>);}