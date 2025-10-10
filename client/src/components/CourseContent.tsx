import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import type { Subjects } from "../interface/interface";
import CourseCard from "./CourseCard";
import { fetchSubjects } from "../redux/slice/subjectSlice"; 

const CourseContent = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { subjects, loading } = useSelector((state: RootState) => state.subjects);

  const [filter, setFilter] = useState<"all" | "completed" | "incomplete">("all");

  useEffect(() => {
    dispatch(fetchSubjects());
  }, [dispatch]);

  const filteredSubjects = subjects.filter((s: Subjects) => {
    if (filter === "completed") return s.status === "completed";
    if (filter === "incomplete") return s.status === "incomplete";
    return true;
  });

  return (
    <main className="px-40 py-12 bg-[#FFFFFF] flex flex-col gap-8">
      <div className="flex gap-8 pb-2 text-sm">
        <span
          className={`pb-1 cursor-pointer ${
            filter === "all"
              ? "font-semibold border-b-2 border-black"
              : "text-gray-400"
          }`}
          onClick={() => setFilter("all")}
        >
          Tất cả môn học
        </span>
        <span
          className={`pb-1 cursor-pointer ${
            filter === "completed"
              ? "font-semibold border-b-2 border-black"
              : "text-gray-400"
          }`}
          onClick={() => setFilter("completed")}
        >
          Đã hoàn thành
        </span>
        <span
          className={`pb-1 cursor-pointer ${
            filter === "incomplete"
              ? "font-semibold border-b-2 border-black"
              : "text-gray-400"
          }`}
          onClick={() => setFilter("incomplete")}
        >
          Chưa hoàn thành
        </span>
      </div>
      
      {loading ? (
        <div>Đang tải...</div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 md:grid-cols-3 sm:grid-cols-1">
          {filteredSubjects.map((subject: Subjects) => (
            <CourseCard key={subject.id} title={subject.subject_name} />
          ))}
        </div>
      )}
    </main>
  );
};

export default CourseContent;
