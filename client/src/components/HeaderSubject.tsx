import { AppstoreOutlined,ExclamationCircleOutlined } from "@ant-design/icons";
import chuong from "../assets/chuong.png";
import caiDat from "../assets/cai_dat.png";
import hoiCham from "../assets/hoi_cham.png";
import { Dropdown, Menu, Button,Modal } from "antd";
import { useState } from "react";

export default function SubjectHeader() {
  const [open, setOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("status");
    sessionStorage.removeItem("page");
    window.location.reload();
  };

  const menu = (
    <Menu>
      <Menu.Item key="logout">
        <Button type="text" onClick={() => setDeleteModal(true)} style={{ width: "100%" }}>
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
        <Dropdown overlay={menu} trigger={["click"]} onVisibleChange={setOpen} visible={open}>
          <img
            src="https://tintuc.dienthoaigiakho.vn/wp-content/uploads/2023/08/cong-thuc-chinh-anh-chan-dung1.jpg"
            alt="avatar"
            className="w-8 h-8 object-cover rounded-full cursor-pointer "
            onClick={() => setOpen(!open)}
          />
        </Dropdown>
      </div>
      <Modal open={deleteModal} footer={null} onCancel={() => setDeleteModal(false)} centered>
        <div className="text-center">
          <ExclamationCircleOutlined className=" text-3xl mb-3" />
          <h2 className="text-lg font-semibold mb-2">Xác nhận</h2>
          <p className="text-gray-600 mb-4">
            Bạn có chắc muốn đăng xuất không ?
          </p>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setDeleteModal(false)}>Hủy</Button>
            <Button danger type="primary" onClick={handleLogout}>
              Ok
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
