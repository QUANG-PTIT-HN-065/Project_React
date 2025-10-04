import React, { useState } from "react";
import { Table, Button, Select } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import type { Lessons } from "../interface/interface";

const LessonManagement: React.FC = () => {
  const [data, setData] = useState<Lessons[]>([
    { id: 1, lesson_name: "Session 01 - Tổng quan về HTML", subject_id: 2, time: 45, status: "completed", created_at: "" },
    { id: 2, lesson_name: "Session 02 - Thẻ Inline và Block", subject_id: 2, time: 60, status: "incomplete", created_at: "" },
    { id: 3, lesson_name: "Session 03 - Form và Table", subject_id: 2, time: 40, status: "completed", created_at: "" },
    { id: 4, lesson_name: "Session 04 - CSS cơ bản", subject_id: 2, time: 45, status: "incomplete", created_at: "" },
    { id: 5, lesson_name: "Session 05 - CSS layout", subject_id: 2, time: 60, status: "incomplete", created_at: "" },
  ]);

  const toggleStatus = (id: number) => {
    setData((prev) => prev.map((lesson) => (lesson.id === id ? { ...lesson, status: lesson.status === "completed" ? "incomplete" : "completed" } : lesson)));
  };

  const columns: ColumnsType<Lessons> = [
    {
      title: "Tên bài học",
      dataIndex: "lesson_name",
      key: "lesson_name",
    },
    {
      title: "Thời gian học",
      dataIndex: "time",
      key: "time",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: Lessons["status"]) =>
        status === "completed" ? (
          <span className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs w-fit">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Đã hoàn thành
          </span>
        ) : (
          <span className="flex items-center gap-2 text-red-600 bg-red-50 px-3 py-1 rounded-full text-xs w-fit">
            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            Chưa hoàn thành
          </span>
        ),
    },
    {
      title: "Chức năng",
      key: "action",
      render: () => (
        <div className="flex gap-3">
          <Button type="text" danger icon={<DeleteOutlined />} />
          <Button type="text" icon={<EditOutlined />} />
        </div>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys: data.filter((d) => d.status === "completed").map((d) => d.id),
    onSelect: (record: Lessons) => {
      toggleStatus(record.id);
    },
    onChange: (selectedRowKeys: React.Key[]) => {
      setData((prev) =>
        prev.map((lesson) => ({
          ...lesson,
          status: selectedRowKeys.includes(lesson.id) ? "completed" : "incomplete",
        }))
      );
    },
  };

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
            defaultValue="all"
            style={{ width: 200 }}
            options={[
              { value: "all", label: "Lọc Theo Môn Học" },
              { value: "active", label: "Đang học" },
              { value: "inactive", label: "Ngừng học" },
            ]}
          />
          <Button type="primary">Thêm mới bài học</Button>
        </div>
      </div>

      <Table
        rowKey="id"
        rowSelection={rowSelection}
        columns={columns}
        dataSource={data}
        rowClassName={(record) => (record.status === "completed" ? "row-done" : "row-pending")}
        pagination={{ pageSize: 4 }}
      />
    </div>
  );
};

export default LessonManagement;
