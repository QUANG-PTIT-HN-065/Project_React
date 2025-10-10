import React, { useState } from "react";
import { Layout, Input, Space, Menu, Button, Dropdown,Modal } from "antd";
import { SearchOutlined, HeartOutlined, UserOutlined,ExclamationCircleOutlined } from "@ant-design/icons";

const { Header } = Layout;

interface AppHeaderProps {
  className?: string;
}

const AppHeader: React.FC<AppHeaderProps> = ({ className }) => {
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
        <Button type="text" onClick={()=>setDeleteModal(true)} style={{ width: "100%" }}>
          Đăng xuất
        </Button>
      </Menu.Item>
    </Menu>
  );
  return (
    <>
      <Header
        className={className}
        style={{
          display: "flex",
          alignItems: "center",
          background: "#fff",
          height: 88,
          padding: "28px 160px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
        }}
      >
        <Input
          prefix={<SearchOutlined />}
          placeholder="Tìm kiếm"
          style={{
            width: 668,
            marginRight: 56,
            padding: "8px 16px",
            background: "#f5f5f5",
            borderRadius: "8px",
          }}
        />
        <div style={{ display: "flex", gap: "32px", flex: 1 }}>
          <span style={{ fontWeight: 500, color: "#000", cursor: "pointer" }}>Trang chủ</span>
          <span style={{ color: "#999", cursor: "no-drop" }}>Môn học</span>
          <span style={{ color: "#999", cursor: "no-drop" }}>Bài học</span>
        </div>
        <Space
          size="large"
          style={{
            width: 80,
            height: 32,
            display: "flex",
            gap: 24,
          }}
        >
          <HeartOutlined style={{ fontSize: "18px" }} />

          <Dropdown overlay={menu} trigger={["click"]} onVisibleChange={setOpen} visible={open}>
            <UserOutlined style={{ fontSize: "18px" }} onClick={() => setOpen(!open)} />
          </Dropdown>
        </Space>
      </Header>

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
    </>
  );
};

export default AppHeader;
