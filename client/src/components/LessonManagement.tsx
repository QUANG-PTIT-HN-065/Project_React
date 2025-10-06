import React, { useEffect, useState, useMemo } from "react";
import { Table, Button, Select, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import type { Lessons } from "../interface/interface";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import { fetchLessons, deleteLesson, toggleStatus } from "../redux/slice/lessonSlice";
import LessonModal from "../components/LessonModal";

const LessonManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector((state) => state.lessons);
  const [modalOpen, setModalOpen] = useState(false);
  const [editLesson, setEditLesson] = useState<Lessons | null>(null);
  const [filterSubject, setFilterSubject] = useState<string>("all");

  const subjects = useMemo(() => {
    return Array.from(new Set(data.map((l) => l.subject_name)));
  }, [data]);

  const sortLessons = (lessons: Lessons[]) => {
    return [...lessons].sort((a, b) => {
      const timeA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const timeB = b.created_at ? new Date(b.created_at).getTime() : 0;
      return timeB - timeA;
    });
  };

  const filteredData = useMemo(() => {
  const result =
    filterSubject === "all"
      ? data
      : data.filter((lesson) => lesson.subject_name === filterSubject);

  return sortLessons(result); 
}, [data, filterSubject]);


  useEffect(() => {
    dispatch(fetchLessons());
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    try {
      await dispatch(deleteLesson(id)).unwrap();
      message.success("Xóa thành công!");
    } catch {
      message.error("Không thể xóa bài học!");
    }
  };

  const handleToggleStatus = async (id: number, newStatus?: "completed" | "incomplete") => {
    const lesson = data.find((l) => l.id === id);
    if (!lesson) return;
    const status = newStatus ?? (lesson.status === "completed" ? "incomplete" : "completed");
    try {
      await dispatch(toggleStatus({ id, status })).unwrap();
    } catch {
      message.error("Không thể cập nhật trạng thái!");
    }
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
      render: (_, record) => (
        <div className="flex gap-3">
          <Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.id)} />
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => {
              setEditLesson(record);
              setModalOpen(true);
            }}
          />
        </div>
      ),
    },
  ];

  const rowSelection = {
    selectedRowKeys: data.filter((d) => d.status === "completed").map((d) => d.id),
    onSelect: (record: Lessons) => {
      handleToggleStatus(record.id);
    },
    onChange: async (selectedRowKeys: React.Key[]) => {
      try {
        for (const lesson of data) {
          const newStatus = selectedRowKeys.includes(lesson.id) ? "completed" : "incomplete";
          if (lesson.status !== newStatus) {
            await dispatch(toggleStatus({ id: lesson.id, status: newStatus })).unwrap();
          }
        }
      } catch {
        message.error("Không thể cập nhật trạng thái hàng loạt!");
      }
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
        <h1 className="text-xl font-semibold">Bài học</h1>
        <div className="flex gap-2">
          <Select
            value={filterSubject}
            style={{ width: 200 }}
            onChange={(value) => setFilterSubject(value)}
            options={[{ value: "all", label: "Lọc Theo Môn Học" }, ...subjects.map((s) => ({ value: s, label: s }))]}
          />
          <Button
            type="primary"
            onClick={() => {
              setEditLesson(null);
              setModalOpen(true);
            }}
          >
            Thêm mới bài học
          </Button>
        </div>
      </div>

      <Table
        rowKey="id"
        rowSelection={rowSelection}
        columns={columns}
        dataSource={filteredData}
        loading={loading}
        rowClassName={(record) => (record.status === "completed" ? "row-done" : "row-pending")}
        pagination={{ pageSize: 4 }}
      />

      <LessonModal open={modalOpen} onClose={() => setModalOpen(false)} editData={editLesson} />
    </div>
  );
};

export default LessonManagement;
