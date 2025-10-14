import { CheckCircleOutlined } from "@ant-design/icons";
import type { CourseCardProps } from "../interface/interface";

const CourseCard: React.FC<CourseCardProps> = ({ title, status, sessions }) => {
    sessions = sessions.sort((a, b) => new Date(a.created_at ?? 0).getTime() - new Date(b.created_at ?? 0).getTime())
  return (
    <div className="w-[370px] h-[362px] border rounded-lg p-6 flex flex-col">
      <h2 className="text-xl font-semibold mb-6">{title}</h2>
      <div className="flex flex-col gap-4 flex-1 justify-center">
        {sessions.length > 0 ? (
          sessions.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <CheckCircleOutlined className={status === "completed" ? "text-green-500" : "text-gray-400"} />
              <span>{item.lesson_name}</span>
            </div>
          ))
        ) : (
          <div className="text-gray-400 text-center">Chưa có buổi học nào</div>
        )}
      </div>
      {sessions.length > 0 && (
        <div className="mt-4 text-center font-medium cursor-pointer">
          Xem thêm
        </div>
      )}
    </div>
  );
};

export default CourseCard;
