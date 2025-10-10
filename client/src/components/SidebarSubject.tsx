import { Menu } from "antd";
import {
  PieChartOutlined,
  BookOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import BookImg from "../assets/stack-of-books.png"

interface SidebarSubjectProps {
  activeKey: string;
  onMenuClick: (key: string) => void;
}

export default function SidebarSubject({ activeKey, onMenuClick }: SidebarSubjectProps) {
  const handleMenuClick = (e: { key: string }) => {
    const { key } = e;
    switch (key) {
      case "1":
        // Thống kê 
        break;
      case "2":
        onMenuClick("subject");
        sessionStorage.setItem("page", "subject");
        break;
      case "3":
        onMenuClick("lesson");
        sessionStorage.setItem("page", "lesson");
        break;
      default:
        break;
    }
  };

  const getSelectedKey = () => {
    switch (activeKey) {
      case "subject":
        return ["2"];
      case "lesson":
        return ["3"];
      default:
        return ["2"];
    }
  };

  return (
    <div className="h-screen bg-[#F6F8F9]">
      <div className="p-4 flex gap-2">
        <img src={BookImg} alt="" className="w-8 h-8 object-contain rounded"/>
        <div>
            <p className="font-bold text-lg">Study Tracker</p>
            <p >Quản lý tiến độ học tập</p>
        </div>
      </div>
      <Menu
        mode="inline"
        selectedKeys={getSelectedKey()}
        style={{ border: "none", backgroundColor: "#F6F8F9" }}
        onClick={handleMenuClick}
      >
        <Menu.Item key="1" style={{ cursor: "no-drop"}} icon={<PieChartOutlined/>}>
          Thống kê
        </Menu.Item>
        <Menu.Item key="2" icon={<BookOutlined />}>
          Quản lý môn học
        </Menu.Item>
        <Menu.Item key="3" icon={<FileTextOutlined />}>
          Quản lý bài học
        </Menu.Item>
      </Menu>
    </div>
  );
}
