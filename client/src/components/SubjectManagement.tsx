import React, { useEffect, useState } from "react";
import { Table, Button, Select, Input, Modal, Form, Radio, message } from "antd";
import { DeleteOutlined, EditOutlined, ArrowUpOutlined, ArrowDownOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import type { Subjects } from "../interface/interface";
import { AdminComponent } from "../hooks/hook";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { fetchSubjects, addSubject, updateSubject, deleteSubject } from "../redux/slice/subjectSlice";

const SubjectManagement: React.FC = () => {
  AdminComponent();
  const dispatch = useDispatch<AppDispatch>();
  const { subjects, loading } = useSelector((state: RootState) => state.subjects);

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedSubject, setSelectedSubject] = useState<Subjects | null>(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [addEditModal, setAddEditModal] = useState(false);
  const [form] = Form.useForm();


  useEffect(() => {
    dispatch(fetchSubjects());
  }, [dispatch]);

  const filteredSubjects = subjects
    .filter((s) => s.subject_name.toLowerCase().includes(searchText.toLowerCase()))
    .filter((s) => {
      if (statusFilter === "active") return s.status === "completed";
      if (statusFilter === "inactive") return s.status === "incomplete";
      return true;
    })
    .sort((a, b) => (sortOrder === "asc" ? a.subject_name.localeCompare(b.subject_name) : b.subject_name.localeCompare(a.subject_name)));

  const handleDelete = async () => {
    if (!selectedSubject) return;
    await dispatch(deleteSubject(selectedSubject.id));
    message.success("Xóa thành công!");
    setDeleteModal(false);
  };

  const openAddEditModal = (subject?: Subjects) => {
    if (subject) {
      setSelectedSubject(subject);
      form.setFieldsValue(subject);
    } else {
      setSelectedSubject(null);
      form.resetFields();
      form.setFieldsValue({ status: "completed" });
    }
    setAddEditModal(true);
  };

  const handleSave = async () => {
    const values = await form.validateFields();
    if (selectedSubject) {
      await dispatch(updateSubject({ ...selectedSubject, ...values }));
      message.success("Cập nhật môn học thành công!");
    } else {
      await dispatch(addSubject(values));
      message.success("Thêm môn học thành công!");
    }
    setAddEditModal(false);
  };

  const columns: ColumnsType<Subjects> = [
    {
      title: (
        <div className="flex items-center gap-2">
          Tên môn học
          <Button type="text" icon={sortOrder === "asc" ? <ArrowUpOutlined /> : <ArrowDownOutlined />} onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")} />
        </div>
      ),
      dataIndex: "subject_name",
      key: "subject_name",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      render: (status: string) =>
        status === "completed" ? (
          <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs">Đang hoạt động</span>
        ) : (
          <span className="text-red-600 bg-red-50 px-3 py-1 rounded-full text-xs">Ngừng hoạt động</span>
        ),
    },
    {
      title: "Chức năng",
      key: "action",
      render: (_, record) => (
        <div className="flex gap-3">
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              setSelectedSubject(record);
              setDeleteModal(true);
            }}
          />
          <Button type="text" icon={<EditOutlined />} onClick={() => openAddEditModal(record)} />
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Môn học</h1>
        <div className="flex gap-2">
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 200 }}
            options={[
              { value: "all", label: "Tất cả" },
              { value: "active", label: "Đang hoạt động" },
              { value: "inactive", label: "Ngừng hoạt động" },
            ]}
          />
          <Button type="primary" onClick={() => openAddEditModal()}>
            Thêm mới môn học
          </Button>
        </div>
      </div>

      <div className="mb-4 flex justify-end">
        <Input placeholder="Tìm kiếm môn học..." value={searchText} onChange={(e) => setSearchText(e.target.value)} style={{ width: 300 }} />
      </div>

      <Table loading={loading} rowKey="id" columns={columns} dataSource={filteredSubjects} pagination={{ pageSize: 4 }} />

      <Modal open={deleteModal} footer={null} onCancel={() => setDeleteModal(false)} centered>
        <div className="text-center">
          <ExclamationCircleOutlined className=" text-3xl mb-3" />
          <h2 className="text-lg font-semibold mb-2">Xác nhận</h2>
          <p className="text-gray-600 mb-4">
            Bạn có chắc muốn xóa môn học <strong>{selectedSubject?.subject_name}</strong> khỏi hệ thống không?
          </p>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setDeleteModal(false)}>Hủy</Button>
            <Button danger type="primary" onClick={handleDelete}>
              Xóa
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={addEditModal}
        onCancel={() => setAddEditModal(false)}
        onOk={handleSave}
        okText={selectedSubject ? "Cập nhật" : "Thêm"}
        cancelText="Hủy"
        centered
        title={selectedSubject ? "Cập nhật môn học" : "Thêm mới môn học"}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="subject_name" label="Tên môn học" rules={[{ required: true, message: "Không được để trống tên môn học" }]}>
            <Input placeholder="Nhập tên môn học..." />
          </Form.Item>

          <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
            <Radio.Group>
              <Radio value="completed">Đang hoạt động</Radio>
              <Radio value="incomplete">Ngừng hoạt động</Radio>
            </Radio.Group>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default SubjectManagement;
