import React, { useEffect, useState, useRef } from "react";
import { Table, Button, Select, Input, Modal, message } from "antd";
import { DeleteOutlined, EditOutlined, ExclamationCircleOutlined, ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import type { Subjects, FetchParams } from "../interface/interface";
import { AdminComponent } from "../hooks/hook";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { fetchSubjects, addSubject, updateSubject, deleteSubject } from "../redux/slice/subjectSlice";
import SubjectModal from "../components/SubjectModal";

const SubjectManagement: React.FC = () => {
  AdminComponent();
  const dispatch = useDispatch<AppDispatch>();
  const { subjects, loading, total } = useSelector((state: RootState) => state.subjects);

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortField, setSortField] = useState<string | undefined>(undefined);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc" | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const [selectedSubject, setSelectedSubject] = useState<Subjects | null>(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [addEditModal, setAddEditModal] = useState(false);

  const searchRef = useRef<number | null>(null);

  useEffect(() => {
    if (searchRef.current) window.clearTimeout(searchRef.current);
    searchRef.current = window.setTimeout(() => {
      setPage(1);
      loadData(1, pageSize, searchText, statusFilter, sortField, sortOrder);
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  useEffect(() => {
    loadData(page, pageSize, searchText, statusFilter, sortField, sortOrder);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, statusFilter, sortField, sortOrder]);

  const loadData = (p = 1, limit = pageSize, search = "", status = "all", sField?: string, sOrder?: "asc" | "desc") => {
    const params: FetchParams = {
      page: p,
      limit,
    };
    if (search) params.search = search;
    if (status !== "all") params.status = status === "active" ? "completed" : "incomplete";
    if (sField) params.sortBy = sField;
    if (sOrder) params.sortOrder = sOrder;
    dispatch(fetchSubjects(params));
  };

  const handleTableChange = (pagination: TablePaginationConfig) => {
    const { current = 1, pageSize: ps = 4 } = pagination;
    setPage(current as number);
    setPageSize(ps as number);
  };

  const handleDelete = async () => {
    if (!selectedSubject) return;
    await dispatch(deleteSubject(selectedSubject.id));
    message.success("Xóa thành công!");
    setDeleteModal(false);
    loadData(page, pageSize, searchText, statusFilter, sortField, sortOrder);
  };

  const openAddEditModal = (subject?: Subjects) => {
    if (subject) {
      setSelectedSubject(subject);
    } else {
      setSelectedSubject(null);
    }
    setAddEditModal(true);
  };

  const toggleSort = () => {
    if (!sortOrder || sortOrder === "desc") {
      setSortField("subject_name");
      setSortOrder("asc");
    } else {
      setSortField("subject_name");
      setSortOrder("desc");
    }
  };

  const columns: ColumnsType<Subjects> = [
    {
      title: (
        <div className="flex items-center gap-2 cursor-pointer" onClick={toggleSort}>
          Tên môn học
          {sortField === "subject_name" && sortOrder === "asc" && <ArrowUpOutlined />}
          {sortField === "subject_name" && sortOrder === "desc" && <ArrowDownOutlined />}
          {!sortOrder && <ArrowUpOutlined className="opacity-30" />}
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
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Môn học</h1>
        <div className="flex gap-2">
          <Select
            value={statusFilter}
            onChange={(v) => {
              setStatusFilter(v);
              setPage(1);
            }}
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
        <Input placeholder="Tìm kiếm môn học..." value={searchText} onChange={(e) => setSearchText(e.target.value)} style={{ width: 300 }} allowClear />
      </div>

      <Table
        loading={loading}
        rowKey="id"
        columns={columns}
        dataSource={subjects}
        pagination={{
          current: page,
          pageSize: pageSize,
          total: total ?? 0,
        }}
        onChange={handleTableChange}
      />

      {/* Modal xác nhận xóa */}
      <Modal open={deleteModal} footer={null} onCancel={() => setDeleteModal(false)} centered>
        <div className="text-center">
          <ExclamationCircleOutlined className=" text-3xl mb-3" />
          <h2 className="text-lg font-semibold mb-2">Xác nhận</h2>
          <p className="text-gray-600 mb-4">
            Bạn có chắc muốn xóa môn học <strong>{selectedSubject?.subject_name}</strong> không?
          </p>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setDeleteModal(false)}>Hủy</Button>
            <Button danger type="primary" onClick={handleDelete}>
              Xóa
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal thêm/sửa */}
      <SubjectModal
        open={addEditModal}
        onClose={() => setAddEditModal(false)}
        editData={selectedSubject}
        onSave={async (values) => {
          if (selectedSubject) {
            await dispatch(updateSubject({ id: selectedSubject.id, ...values }));
            message.success("Cập nhật môn học thành công!");
          } else {
            await dispatch(addSubject(values));
            message.success("Thêm môn học thành công!");
          }
          setAddEditModal(false);
          loadData(page, pageSize, searchText, statusFilter, sortField, sortOrder);
        }}
      />
    </div>
  );
};

export default SubjectManagement;
