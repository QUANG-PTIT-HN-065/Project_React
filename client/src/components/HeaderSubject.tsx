import { AppstoreOutlined } from "@ant-design/icons";
import chuong from "../assets/chuong.png";
import caiDat from "../assets/cai_dat.png";
import hoiCham from "../assets/hoi_cham.png";
import { Dropdown, Menu, Button } from "antd";
import { useState } from "react";

export default function SubjectHeader() {
  const [open, setOpen] = useState(false);
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("status");
    sessionStorage.removeItem("page");
    window.location.reload();
  };

  const menu = (
    <Menu>
      <Menu.Item key="logout">
        <Button type="text" onClick={handleLogout} style={{ width: "100%" }}>
          Đăng xuất
        </Button>
      </Menu.Item>
    </Menu>
  );

  return (
    <div className="flex justify-between items-center mb-5 border-b border-[#E5E9EB] pb-">
      <div className="flex items-center gap-2">
        <AppstoreOutlined className="text-xl" />
      </div>

      <div className="flex gap-2 items-center mb-4">
        <img src={chuong} alt="chuông" className="w-8 h-8 object-contain rounded" />
        <img src={caiDat} alt="cài đặt" className="w-8 h-8 object-contain rounded" />
        <img src={hoiCham} alt="hỏi chấm" className="w-8 h-8 object-contain rounded" />
        <Dropdown
          overlay={menu}
          trigger={["click"]}
          onVisibleChange={setOpen}
          visible={open}
        >
          <img
            src="https://tintuc.dienthoaigiakho.vn/wp-content/uploads/2023/08/cong-thuc-chinh-anh-chan-dung1.jpg"
            alt="avatar"
            className="w-8 h-8 object-cover rounded-full cursor-pointer "
            onClick={() => setOpen(!open)}
          />
        </Dropdown>
      </div>
    </div>
  );
}
