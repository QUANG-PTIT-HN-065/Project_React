import React, { useEffect } from "react";
import { Table, Button, Select, Input } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import type { Subjects } from "../interface/interface";
import { AdminComponent } from "../hooks/hook";
import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { 
  fetchSubjects, 
  deleteSubject, 
  toggleSubjectStatus, 
  setSearchText, 
  setStatusFilter 
} from "../redux/slice/subjectSlice";

const SubjectManagement: React.FC = () => {
  AdminComponent(); 

  const dispatch = useAppDispatch();
  const { filteredSubjects, loading, searchText, statusFilter } = useAppSelector(state => state.subjects);

  useEffect(() => {
    dispatch(fetchSubjects());
  }, [dispatch]);

  const handleDeleteSubject = (id: number) => {
    dispatch(deleteSubject(id));
  };

  const handleToggleStatus = (record: Subjects) => {
    const newStatus = record.status === 'completed' ? 'incomplete' : 'completed';
    dispatch(toggleSubjectStatus({ id: record.id, status: newStatus }));
  };

  const columns: ColumnsType<Subjects> = [
    {
      title: "Tên môn học",
      dataIndex: "subject_name",
      key: "name",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: Subjects["status"]) =>
        status === "completed" ? (
          <span className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs w-fit">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Đang Hoạt Động
          </span>
        ) : (
          <span className="flex items-center gap-2 text-red-600 bg-red-50 px-3 py-1 rounded-full text-xs w-fit">
            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            Ngừng Hoạt Động
          </span>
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
            onClick={() => handleDeleteSubject(record.id)}
          />
          <Button 
            type="text" 
            icon={<EditOutlined />}
            onClick={() => handleToggleStatus(record)}
          />
        </div>
      ),
    },
  ];

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 16,
          alignItems: "center",
        }}
      >
        <h1 className="text-xl font-semibold">Môn học</h1>
        <div className="flex gap-2">
          <Select
            value={statusFilter}
            onChange={(value) => dispatch(setStatusFilter(value))}
            style={{ width: 200 }}
            options={[
              { value: "all", label: "Lọc Theo Trạng thái" },
              { value: "active", label: "Đang Hoạt Động" },
              { value: "inactive", label: "Ngừng Hoạt Động" },
            ]}
          />
          <Button type="primary">Thêm mới môn học</Button>
        </div>
      </div>
      <div className="mb-4 flex justify-end">
        <Input 
          placeholder="Tìm kiếm môn học theo tên..." 
          value={searchText} 
          onChange={(e) => dispatch(setSearchText(e.target.value))} 
          style={{ width: 300 }} 
        />
      </div>
      <Table
        loading={loading}
        rowKey="id"
        columns={columns}
        dataSource={filteredSubjects}
        rowClassName={(record) => (record.status === "completed" ? "row-done" : "row-pending")}
        pagination={{
          pageSize: 4,
        }}
      />
    </div>
  );
};

export default SubjectManagement;