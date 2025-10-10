import { CheckCircleOutlined } from "@ant-design/icons";

interface CourseCardProps {
  title: string;
}

const sessions = ["Session 01: Tổng quan về HTML", "Session 02: Thẻ Inline và Block", "Session 03: Thẻ hình ảnh", "Session 04: Thẻ chuyển trang", "Session 05: Thẻ Semantic"  ];

const CourseCard: React.FC<CourseCardProps> = ({ title }) => {
  return (
    <div className="w-[370px] h-[362px] border rounded-lg p-6 flex flex-col">
      <h2 className="text-xl font-semibold mb-6">{title}</h2>
      <div className="flex flex-col gap-4 flex-1 justify-center">
        {sessions.length > 0 ? (
            sessions.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <CheckCircleOutlined />
            <span>{item}</span> 
          </div>
        ))
        ):(<div className="text-gray-400 text-center">Chưa có buổi học nào</div>)}
      </div>
      {sessions.length > 0 ? <div className="mt-4 text-center font-medium cursor-pointer">Xem thêm</div> : null}
    </div>
  );
};

export default CourseCard;
