import React, { useEffect } from "react";
import { Modal, Form, Input, Radio, message } from "antd";
import { useAppDispatch, useAppSelector } from "../hooks/hook";
import { fetchSubjects } from "../redux/slice/subjectSlice";
import type { SubjectModalProps } from "../interface/interface";

const SubjectModal: React.FC<SubjectModalProps> = ({
  open,
  onClose,
  onSave,
  editData,
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const { subjects } = useAppSelector((state) => state.subjects);

  useEffect(() => {
    if (open) {
      dispatch(fetchSubjects({ page: 1, limit: 9999 }));
    }
  }, [dispatch, open]);

  useEffect(() => {
    if (editData) form.setFieldsValue(editData);
    else form.setFieldsValue({ status: "completed" });
  }, [editData, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const isDuplicate = subjects.some(
        (s) =>
          s.subject_name.trim().toLowerCase() ===
            values.subject_name.trim().toLowerCase() &&
          s.id !== editData?.id
      );

      if (isDuplicate) {
        message.error("Tên môn học đã tồn tại!");
        return;
      }

      await onSave(values);
      form.resetFields();
      onClose();
    } catch (err) {
      console.error("Lỗi khi lưu môn học:", err);
    }
  };

  return (
    <Modal
      open={open}
      title={editData ? "Cập nhật môn học" : "Thêm mới môn học"}
      onCancel={() => {
        form.resetFields();
        onClose();
      }}
      onOk={handleOk}
      okText={editData ? "Cập nhật" : "Thêm"}
      cancelText="Hủy"
      centered
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="subject_name"
          label="Tên môn học"
          rules={[
            { required: true, message: "Không được để trống tên môn học" },
            {
              validator: (_, value) => {
                if (
                  value &&
                  subjects.some(
                    (s) =>
                      s.subject_name.trim().toLowerCase() ===
                        value.trim().toLowerCase() &&
                      s.id !== editData?.id
                  )
                ) {
                  return Promise.reject("Tên môn học đã tồn tại!");
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input placeholder="Nhập tên môn học..." />
        </Form.Item>

        <Form.Item
          name="status"
          label="Trạng thái"
          rules={[{ required: true, message: "Vui lòng chọn trạng thái" }]}
        >
          <Radio.Group>
            <Radio value="completed">Đang hoạt động</Radio>
            <Radio value="incomplete">Ngừng hoạt động</Radio>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default SubjectModal;
