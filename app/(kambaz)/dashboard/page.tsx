"use client";
import CourseCard from "./CourseCard";
import { useState, useEffect } from "react";
import {
  CoursesStore, emptyCourse, useCoursesStore, type Course,
} from "../store/coursesStore";
import { useAccountContext } from "../account/AccountContext";
import axios from "axios";
import * as client from "../courses/client";

// each method called by a UI element event acts on both local (::store)
// and backend (::client) data.
// Call ::client first, which sends an axios request to the link declared in
// backend ::routes. This calls ::dao for data, and sends response back to client.
// ::client then returns the processed data, and with this the UI separately calls
// an update to the local ::store

export default function Dashboard() {
  const { currentUser } = useAccountContext();
  // toggle regular view (user's list + edit/delete) and enroll edit view (full list +enroll/unenroll)
  const [editingEnroll, setEditingEnroll] = useState(false);

  // keep both lists as state fields
  // user 
  const courses: Course[] = useCoursesStore((state: CoursesStore) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  // all
  const [allCourses, setAllCourses] = useState<Course[]>([]);

  // startup: load backend data into store
  useEffect(() => {
    const loadAll = async () => {
      try {
        const all = await client.fetchAllCourses();
        setAllCourses(all);

        if (currentUser) { 
          setCourses(await client.findMyCourses()); 
        }
        else setCourses(all);
      }
      catch (error) {
        if (axios.isAxiosError<{message: string}>(error)) {
          console.log(error.response?.data?.message ?? error.message);
        } 
        else console.log("Unknown error");
      }
    };
    loadAll();
  }, [currentUser]);

  const [course, setCourse] = useState<Course>(emptyCourse);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const onAddCourse = async () => {
    const newCourse = currentUser? 
      await client.createCourse(course) : await client.createUnlogged(course);
    addCourse(newCourse);
    setAllCourses((prev) => [...prev, newCourse]);
  };

  const deleteCourse = useCoursesStore((state) => state.deleteCourse);
  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    deleteCourse(courseId);
    setAllCourses((prev) => prev.filter((c) => c._id !== courseId));
  };

  const updateCourse = useCoursesStore((state) => state.updateCourse);
  const onUpdateCourse = async () => {
    const saved = await client.updateCourse(course);
    updateCourse(saved);
    setAllCourses((prev) => prev.map((c) => c._id === saved._id ? saved : c));
  };

  // check if a particular course is enrolled, so the button
  // and method for the opposite action is rendered
  const enrolledIds = new Set(courses.map((c) => c._id));
  // action handle itself is passed to coursecard button
  const perCourseToggleEnroll = async (c: Course) => {
    if (!currentUser?._id) return;
    if (enrolledIds.has(c._id)) {
      await client.unenrollFromCourse(currentUser?._id, c._id);
      deleteCourse(c._id);   
    } 
    else {
      await client.enrollIntoCourse(currentUser?._id, c._id);
      addCourse(c);
    }
  };

  return ( <div id="wd-dashboard">
    <h1 id="wd-dashboard-title">Dashboard</h1>
    <hr />
    <h5 className="flex flex-wrap items-center gap-2">
      New Course
      <button
        type="button"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        id="wd-add-new-course-click"
        onClick={() => onAddCourse()}
      >
        Add
      </button>
      <button
        type="button"
        className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
        id="wd-update-course-click"
        onClick={() => onUpdateCourse()}
      >
        Update
      </button>
    </h5>

    {/*edit inputs*/}
    <input
      className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
      value={course.name}
      onChange={(e) => setCourse({ ...course, name: e.target.value })}
      id="wd-course-name"
    />
    <textarea
      className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
      rows={5}
      value={course.description}
      onChange={(e) =>
        setCourse({ ...course, description: e.target.value })
      }
      id="wd-course-description"
    />
    <input
      className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
      value={course.number}
      onChange={(e) => setCourse({ ...course, number: e.target.value })}
      id="wd-course-number"
    />
    <input
      className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
      type="date"
      value={course.startDate}
      onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
      id="wd-course-date"
    />

    {/*enrollment button*/}
    <button
        type="button"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        id="wd-edit-enroll"
        onClick = {()=>{
          setEditingEnroll(!editingEnroll);
        }}
      >
        Enrollments
      </button>

    <hr />
    <h2 id="wd-dashboard-published">Published Courses: ({(editingEnroll? allCourses : courses).length})</h2>
    <hr />
    <div
      id="wd-dashboard-courses"
      className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
    >
      {
      (editingEnroll? allCourses : courses).map((c: Course) => (
        <CourseCard
          key={c._id}
          course={c}
          onEdit={() => setCourse(c)}
          onDelete={() => onDeleteCourse(c._id)}
          editingEnroll={editingEnroll}
          enrolled={enrolledIds.has(c._id)}
          onToggleEnroll={() => perCourseToggleEnroll(c)}
        />
      ))}
    </div>

</div>);}

