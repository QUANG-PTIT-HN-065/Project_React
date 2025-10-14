import React, { useEffect, useState } from "react";
import { Modal, Form, Input, Select, InputNumber, message } from "antd";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import type { LessonModalProps, Lessons } from "../interface/interface";
import { fetchLessons } from "../redux/slice/lessonSlice";

const LessonModal: React.FC<LessonModalProps> = ({
  open,
  onClose,
  editData,
  onSave,
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  const { subjects } = useAppSelector((state) => state.subjects);
  const [allLessons, setAllLessons] = useState<Lessons[]>([]); 

  useEffect(() => {
    const loadAllLessons = async () => {
      try {
        const res = await dispatch(fetchLessons({ page: 1, limit: 1000 })).unwrap();
        setAllLessons(res.items || []);
      } catch (err) {
        console.error("Không thể tải toàn bộ lessons:", err);
      }
    };
    if (open) loadAllLessons();
  }, [dispatch, open]);

  useEffect(() => {
    if (editData) form.setFieldsValue(editData);
    else form.resetFields();
  }, [editData, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await onSave(values as Lessons);
      message.success(editData ? "Cập nhật thành công!" : "Thêm bài học thành công!");
      form.resetFields();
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
      <Form
        layout="vertical"
        form={form}
        onValuesChange={(changed) => {
          if (changed.lesson_name) {
            const name = changed.lesson_name.trim().toLowerCase();
            const isDuplicate = allLessons.some(
              (lesson) =>
                lesson.lesson_name.trim().toLowerCase() === name &&
                lesson.id !== editData?.id
            );
            form.setFields([
              {
                name: "lesson_name",
                errors: isDuplicate ? ["Tên bài học đã tồn tại!"] : [],
              },
            ]);
          }
        }}
      >
        <Form.Item
          name="lesson_name"
          label="Tên bài học"
          rules={[
            { required: true, message: "Vui lòng nhập tên bài học" },
            {
              validator: (_, value) => {
                if (!value || !value.trim()) {
                  return Promise.reject("Tên bài học không được để trống!");
                }
                const isDuplicate = allLessons.some(
                  (lesson) =>
                    lesson.lesson_name.trim().toLowerCase() ===
                      value.trim().toLowerCase() &&
                    lesson.id !== editData?.id
                );
                if (isDuplicate) {
                  return Promise.reject("Tên bài học đã tồn tại!");
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input placeholder="Nhập tên bài học" />
        </Form.Item>

        <Form.Item
          name="subject_name"
          label="Môn học"
          rules={[{ required: true, message: "Vui lòng chọn môn học" }]}
        >
          <Select
            placeholder="Chọn môn học"
            options={subjects.map((s) => ({
              value: s.subject_name,
              label: s.subject_name,
            }))}
          />
        </Form.Item>

        <Form.Item
          name="time"
          label="Thời gian học (phút)"
          rules={[{ required: true, message: "Vui lòng nhập thời gian học" }]}
        >
          <InputNumber
            min={10}
            style={{ width: "100%" }}
            placeholder="Nhập thời gian học"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default LessonModal;
