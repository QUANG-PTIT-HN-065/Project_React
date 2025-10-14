import React, { useEffect, useState, useRef } from "react";
import { Table, Button, Select, message, Input, Modal } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import type { Lessons, FetchParamsLessons } from "../interface/interface";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import {
  fetchLessons,
  deleteLesson,
  addLesson,
  updateLesson,
} from "../redux/slice/lessonSlice";
import { fetchSubjects } from "../redux/slice/subjectSlice";
import LessonModal from "../components/LessonModal";

const LessonManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, loading, total } = useAppSelector((state) => state.lessons);
  const { subjects } = useAppSelector((state) => state.subjects);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [editLesson, setEditLesson] = useState<Lessons | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lessons | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [filterSubject, setFilterSubject] = useState<string>("all");
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortField, setSortField] = useState<string | undefined>();
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | undefined>();
  const searchRef = useRef<number | null>(null);
  
  useEffect(() => {
    dispatch(fetchSubjects({ page: 1, limit: 1000 }));
  }, [dispatch]);

  const loadData = (
    p = 1,
    limit = pageSize,
    search = "",
    sField?: string,
    sOrder?: "asc" | "desc"
  ) => {
    const params: FetchParamsLessons = {
      page: p,
      limit,
      search,
      sortBy: sField,
      sortOrder: sOrder,
      subject: filterSubject,
    };
    dispatch(fetchLessons(params));
  };

  useEffect(() => {
    if (searchRef.current) window.clearTimeout(searchRef.current);
    searchRef.current = window.setTimeout(() => {
      setPage(1);
      loadData(1, pageSize, searchText, sortField, sortOrder);
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  useEffect(() => {
    loadData(page, pageSize, searchText, sortField, sortOrder);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, filterSubject, sortField, sortOrder]);

  useEffect(() => {
    const completedKeys = data
      .filter((l) => l.status === "completed")
      .map((l) => l.id);
    setSelectedRowKeys(completedKeys);
  }, [data]);

  const handleDelete = async () => {
    if (!selectedLesson) return;
    await dispatch(deleteLesson(selectedLesson.id));
    message.success("Xóa bài học thành công!");
    setDeleteModal(false);
    loadData(page, pageSize, searchText, sortField, sortOrder);
  };

  const toggleSort = () => {
    if (!sortOrder || sortOrder === "desc") {
      setSortField("lesson_name");
      setSortOrder("asc");
    } else {
      setSortField("lesson_name");
      setSortOrder("desc");
    }
  };

  const handleAddLesson = async (values: Lessons) => {
    if (editLesson) {
      const updatedLesson = { ...values, id: editLesson.id };
      await dispatch(updateLesson(updatedLesson));
    } else {
      await dispatch(addLesson(values));
    }
    setModalOpen(false);
    loadData(1, pageSize, searchText, sortField, sortOrder);
  };

  const columns: ColumnsType<Lessons> = [
    {
      title: (
        <div
          className="flex items-center gap-2 cursor-pointer select-none"
          onClick={toggleSort}
        >
          Tên bài học
          {sortField === "lesson_name" && sortOrder === "asc" && (
            <ArrowUpOutlined />
          )}
          {sortField === "lesson_name" && sortOrder === "desc" && (
            <ArrowDownOutlined />
          )}
          {!sortOrder && <ArrowUpOutlined className="opacity-30" />}
        </div>
      ),
      key: "lesson_name",
      dataIndex: "lesson_name",
    },
    {
      title: "Thời gian học (phút)",
      dataIndex: "time",
      key: "time",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: Lessons["status"]) =>
        status === "completed" ? (
          <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs">
            Đã hoàn thành
          </span>
        ) : (
          <span className="text-red-600 bg-red-50 px-3 py-1 rounded-full text-xs">
            Chưa hoàn thành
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
            onClick={() => {
              setSelectedLesson(record);
              setDeleteModal(true);
            }}
          />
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
    selectedRowKeys,
    onChange: async (newSelectedKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedKeys);
      for (const lesson of data) {
        const shouldBeCompleted = newSelectedKeys.includes(lesson.id);
        if (
          (shouldBeCompleted && lesson.status !== "completed") ||
          (!shouldBeCompleted && lesson.status === "completed")
        ) {
          await dispatch(
            updateLesson({
              ...lesson,
              status: shouldBeCompleted ? "completed" : "pending",
            })
          );
        }
      }
      loadData(page, pageSize, searchText, sortField, sortOrder);
    },
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Bài học</h1>
        <div className="flex gap-2">
          <Select
            value={filterSubject}
            style={{ width: 220 }}
            onChange={(v) => {
              setFilterSubject(v);
              setPage(1);
            }}
            options={[
              { value: "all", label: "Tất cả môn học" },
              ...subjects.map((s) => ({
                value: s.subject_name,
                label: s.subject_name,
              })),
            ]}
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

      <div className="mb-4 flex justify-end">
        <Input
          placeholder="Tìm kiếm bài học..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 220 }}
          allowClear
        />
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        rowSelection={rowSelection}
        pagination={{
          current: page,
          pageSize,
          total,
        }}
        onChange={(pagination: TablePaginationConfig) => {
          const { current = 1, pageSize: ps = 5 } = pagination;
          setPage(current);
          setPageSize(ps);
        }}
        rowClassName={(record) =>
          record.status === "completed" ? "row-done" : "row-pending"
        }
      />

      <Modal
        open={deleteModal}
        footer={null}
        onCancel={() => setDeleteModal(false)}
        centered
      >
        <div className="text-center">
          <ExclamationCircleOutlined className="text-3xl mb-3" />
          <h2 className="text-lg font-semibold mb-2">Xác nhận</h2>
          <p className="text-gray-600 mb-4">
            Bạn có chắc muốn xóa bài học{" "}
            <strong>{selectedLesson?.lesson_name}</strong> không?
          </p>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setDeleteModal(false)}>Hủy</Button>
            <Button danger type="primary" onClick={handleDelete}>
              Xóa
            </Button>
          </div>
        </div>
      </Modal>

      <LessonModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        editData={editLesson}
        onSave={handleAddLesson}
      />
    </div>
  );
};

export default LessonManagement;
