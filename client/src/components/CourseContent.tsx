import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import type { Subjects, Lessons } from "../interface/interface";
import CourseCard from "./CourseCard";
import { fetchSubjects } from "../redux/slice/subjectSlice";
import { fetchLessons } from "../redux/slice/lessonSlice";

const CourseContent = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { subjects, loading: subjectLoading } = useSelector((state: RootState) => state.subjects);
  const { data: lessons, loading: lessonLoading } = useSelector((state: RootState) => state.lessons);

  const [filter, setFilter] = useState<"all" | "completed" | "incomplete">("all");

  useEffect(() => {
    dispatch(fetchSubjects({ page: 1, limit: 9999 }));
    dispatch(fetchLessons({ page: 1, limit: 9999 }));
  }, [dispatch]);

  const filteredSubjects = subjects
    .filter((s: Subjects) => {
      if (filter === "completed") return s.status === "completed";
      if (filter === "incomplete") return s.status === "incomplete";
      return true;
    })
    .sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime());

  const loading = subjectLoading || lessonLoading;

  return (
    <main className="px-40 py-12 bg-[#FFFFFF] flex flex-col gap-8">
      <div className="flex gap-8 pb-2 text-sm">
        <span
          className={`pb-1 cursor-pointer ${filter === "all" ? "font-semibold border-b-2 border-black" : "text-gray-400"}`}
          onClick={() => setFilter("all")}
        >
          Tất cả môn học
        </span>
        <span
          className={`pb-1 cursor-pointer ${filter === "completed" ? "font-semibold border-b-2 border-black" : "text-gray-400"}`}
          onClick={() => setFilter("completed")}
        >
          Đã hoàn thành
        </span>
        <span
          className={`pb-1 cursor-pointer ${filter === "incomplete" ? "font-semibold border-b-2 border-black" : "text-gray-400"}`}
          onClick={() => setFilter("incomplete")}
        >
          Chưa hoàn thành
        </span>
      </div>

      {loading ? (
        <div>Đang tải...</div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8 md:grid-cols-3 sm:grid-cols-1">
          {filteredSubjects.map((subject) => {
            const topSessions = lessons
              .filter((l: Lessons) => l.subject_name === subject.subject_name)
              .sort(
                (a, b) =>
                  new Date(a.created_at ?? 0).getTime() -
                  new Date(b.created_at ?? 0).getTime()
              )
              .slice(0, 5);
            return (
              <CourseCard
                key={subject.id}
                title={subject.subject_name}
                status={subject.status}
                sessions={topSessions}
              />
            );
          })}
        </div>
      )}
    </main>
  );
};

export default CourseContent;
