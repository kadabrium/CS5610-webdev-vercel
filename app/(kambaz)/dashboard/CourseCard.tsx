import Link from "next/link";
import Image from "next/image";
import { useCoursesStore, type Course } from "../store/coursesStore";

type CourseField = {
  course: Course;
  onEdit: () => void;
  onDelete: (id: number|string) => void;
  editingEnroll: boolean;
  enrolled: boolean;
  onToggleEnroll: ()=>void; // call either enroll or unenroll update methods
}

export default function CourseCard({course, onEdit, onDelete, editingEnroll, enrolled, onToggleEnroll}: CourseField) {
//  const deleteCourse = useCoursesStore((state) => state.deleteCourse);
  return (
    <div className="wd-dashboard-course w-[300px] max-w-full overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
      <Link
        href={`/courses/${course._id}/home`}
        className="wd-dashboard-course-link block text-neutral-900 no-underline"
      >
        <Image
          src={course.image}
          width={300}
          height={160}
          alt={course.name}
          className="h-40 w-full object-cover"
        />
        <div className="p-4">
          <h5 className="wd-dashboard-course-title m-0 mb-2 truncate text-lg font-semibold whitespace-nowrap">
            {course.name}
          </h5>
          <p className="wd-dashboard-course-description m-0 mb-3 h-[100px] overflow-hidden text-sm text-neutral-600">
            {course.description}
          </p>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            Go
          </button>

          { // 1 button enroll/unenroll depending on current status in enroll editing mode, 
          // or 2 buttons edit/delete in default mode
          editingEnroll? (<button
            type="button"
            id="wd-enroll-or-unenroll"
            className={`ms-2 rounded px-3 py-1.5 text-sm font-medium text-white ${enrolled ? "bg-red-600" : "bg-green-600"}`}
            onClick={(e) => { e.preventDefault(); onToggleEnroll?.(); }}  // preventDefault: the card is inside a clickable <Link>
          >
            {enrolled ? "Unenroll" : "Enroll"}</button>
            ) : (
          <><button
            type="button"
            id="wd-edit-course-click"
            className="ms-2 inline-flex items-center justify-center rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
            onClick={(event) => {
              event.preventDefault();
              onEdit();
            }}
          >
            Edit
          </button>
          <button
            type="button"
            id="wd-delete-course-click"
            className="ms-2 inline-flex items-center justify-center rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
            onClick={(event) => {
              event.preventDefault();
              onDelete(course._id);
            }}
          >
            Delete
          </button></>)}

        </div>
      </Link>

</div>);}