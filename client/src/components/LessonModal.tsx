import React, { useEffect } from "react";
import { Modal, Form, Input, Select, InputNumber } from "antd";
import { useAppDispatch } from "../hooks/hook";
import { addLesson, updateLesson } from "../redux/slice/lessonSlice";
import type { Lessons } from "../interface/interface";

interface LessonModalProps {
  open: boolean;
  onClose: () => void;
  editData?: Lessons | null;
}

const LessonModal: React.FC<LessonModalProps> = ({ open, onClose, editData }) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (editData) form.setFieldsValue(editData);
    else form.resetFields();
  }, [editData, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editData) {
        await dispatch(updateLesson({ ...editData, ...values })).unwrap();
      } else {
        await dispatch(addLesson(values)).unwrap();
      }
      onClose();
    } catch (err) {
      console.error("Lỗi khi lưu bài học:", err);
    }
  };

  return (
    <Modal
      title={editData ? "Cập nhật bài học" : "Thêm mới bài học"}
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      okText={editData ? "Cập nhật" : "Thêm"}
      cancelText="Hủy"
    >
      <Form layout="vertical" form={form}>
        <Form.Item name="lesson_name" label="Tên bài học" rules={[{ required: true, message: "Nhập tên bài học" }]}>
          <Input />
        </Form.Item>
        <Form.Item name="subject_name" label="Loại môn học" rules={[{ required: true, message: "Chọn môn học" }]}>
          <Select
            options={[
              { value: "C cơ bản", label: "Lập trình C cơ bản" },
              { value: "JavaScript", label: "JavaScript" },
              { value: "Python", label: "Python" },
            ]}
          />
        </Form.Item>
        <Form.Item name="time" label="Thời gian học (phút)" rules={[{ required: true }]}>
          <InputNumber min={10} style={{ width: "100%" }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default LessonModal;
