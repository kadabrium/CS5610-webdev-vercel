"use client"
import { FaUserCircle } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import * as client from "@/app/(kambaz)/account/client";
import * as courseClient from "../../../client"
import { User } from "@/app/(kambaz)/account/AccountContext";
import axios from "axios";

export default function PeopleTablePage() {
  const { cid } = useParams();

  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [enrolledUsers, setEnrolledUsers] = useState<User[]>([]);

  useEffect(() => {
    const loadAllUsers = async () => {
      try {
        const all = await client.reqListAllUsers();
        setAllUsers(all);
      }
      catch (error) {
        if (axios.isAxiosError<{message: string}>(error)) {
          console.log(error.response?.data?.message ?? error.message);
        } 
        else console.log("Unknown error");
      }
    };
    loadAllUsers();

    const loadEnrolls = async () => {
      try {
        if (cid && typeof cid == "string") { setEnrolledUsers(await courseClient.findUsersForCourse(cid)); }
      } 
      catch (error) {
        if (axios.isAxiosError<{message: string}>(error)) {
          console.log(error.response?.data?.message ?? error.message);
        } 
        else console.log("Unknown error");
      }
    };
    loadEnrolls();
  }, [cid]);

  return (
    <div id="wd-people-table" className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Login ID</th>
            <th className="p-2">Section</th>
            <th className="p-2">Role</th>
            <th className="p-2">Last Activity</th>
            <th className="p-2">Total Activity</th>
          </tr>
        </thead>
        <tbody>
          {enrolledUsers.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="wd-full-name p-2 text-nowrap">
                <FaUserCircle className="me-2 inline align-middle text-3xl text-neutral-500" />
                <span className="wd-first-name">{user.firstName}</span>{" "}
                <span className="wd-last-name">{user.lastName}</span>
              </td>
              <td className="wd-login-id p-2">{user.loginId}</td>
              <td className="wd-section p-2">{user.section}</td>
              <td className="wd-role p-2">{user.role}</td>
              <td className="wd-last-activity p-2">{user.lastActivity}</td>
              <td className="wd-total-activity p-2">{user.totalActivity}</td>
            </tr>
          ))}
          <tr className="odd:bg-neutral-50">
            <td className="p-2 text-nowrap">
              <FaUserCircle className="me-2 inline text-4xl text-neutral-500" />
              Ryan Dahl (Old Placeholder)
            </td>
            <td className="p-2">001234561S</td>
            <td className="p-2">S101</td>
            <td className="p-2">TA</td>
            <td className="p-2">2020-10-01</td>
            <td className="p-2">10:21:32</td>
          </tr>
          <tr className="odd:bg-neutral-50">
            <td className="p-2 text-nowrap"><FaUserCircle className="me-2 inline text-4xl text-neutral-500" />Jane Sample</td>
            <td className="p-2">sample001</td>
            <td className="p-2">S101</td>
            <td className="p-2">STUDENT</td>
            <td className="p-2">2024-05-13</td>
            <td className="p-2">01:00:00</td>
          </tr>
          
        </tbody>
      </table>
    </div>
  );
}

