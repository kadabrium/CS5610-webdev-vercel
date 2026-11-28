"use client";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import Module from "./Module";
import Lesson from "./Lesson";
import ModuleControlButtons from "./ModuleControlButtons";
import { useModulesStore, type CourseModule, type ModulesStore } from "@/app/(kambaz)/store/modulesStore";
import ModulesControls from "./ModulesControls";
import * as client from "../../client";

// displayed both as its own page and mested in course home
export default function Modules() {
  // list of modules under curr course
  const { cid } = useParams();

  const modules = useModulesStore((state: ModulesStore) => state.modules)
    .filter((module) => module.course == cid);

  const setModules = useModulesStore((state) => state.setModules);

  useEffect(() => {
    const loadAllModules = async () => {
      if (!cid || typeof cid != "string") return;
      setModules(await client.findModulesForCourse(cid));
    };
    loadAllModules();
  }, [cid]);

  return (<div>
      <ModulesControls/>

      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules.map((module: CourseModule) => (
          <Module key={module._id} mod={module} extra={<ModuleControlButtons moduleId={module._id} />}>

            {module.lessons?.map((lesson) => (
                <Lesson key={lesson._id} 
                title={lesson.name} />))}

          </Module>
        ))}
      </ul>
      
</div>);}

