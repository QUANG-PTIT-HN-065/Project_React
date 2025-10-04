import React, { useEffect } from "react";
import { Form, Input, Button, Checkbox, Typography, message } from "antd";
import type { ValidateErrorEntity } from "rc-field-form/lib/interface";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import type { SigninForm } from "../interface/interface";
import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { signupUser, clearError } from "../redux/slice/authSlice";

const { Title, Text } = Typography;

const Signin: React.FC = () => {
  const [form] = Form.useForm<SigninForm>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/subjects");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const onFinish = async (values: SigninForm) => {
    try {
      await dispatch(signupUser(values)).unwrap();
      message.success("Đăng ký thành công!");
      form.resetFields();
      navigate("/");
    } catch (err: unknown) {
      if (err instanceof Error) {
        message.error(err.message || "Đăng ký thất bại");
      } else {
        message.error("Đăng ký thất bại");
      }
    }
  };

  const onFinishFailed = (errorInfo: ValidateErrorEntity<SigninForm>) => {
    console.log("Failed:", errorInfo);
    message.error("Vui lòng kiểm tra lại thông tin đã nhập");
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#FFFFFF",
      }}
    >
      <div
        style={{
          width: 400,
          padding: 32,
          textAlign: "center",
        }}
      >
        <Title className="tytleSingin" level={1} style={{ marginBottom: 8 }}>
          Đăng ký tài khoản
        </Title>
        <Text type="secondary">Đăng ký tài khoản để sử dụng dịch vụ</Text>

        <Form name="register" form={form} layout="vertical" onFinish={onFinish} onFinishFailed={onFinishFailed} style={{ marginTop: 24, textAlign: "left" }}>
          <div style={{ display: "flex", gap: 8 }}>
            <Form.Item name="last_name" label="Họ và tên đệm" style={{ flex: 1 }} rules={[{ required: true, message: "Vui lòng nhập họ và tên đệm" }]}>
              <Input />
            </Form.Item>

            <Form.Item name="first_name" label="Tên" style={{ flex: 1 }} rules={[{ required: true, message: "Vui lòng nhập tên" }]}>
              <Input />
            </Form.Item>
          </div>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Vui lòng nhập email" },
              { type: "email", message: "Email không hợp lệ" },
            ]}
          >
            <Input placeholder="you@company.com" />
          </Form.Item>

          <Form.Item
            name="password"
            label="Mật khẩu"
            rules={[
              { required: true, message: "Vui lòng nhập mật khẩu" },
              { min: 6, message: "Mật khẩu phải có ít nhất 6 ký tự" },
              { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, message: "Mật khẩu phải chứa ít nhất 1 chữ hoa, 1 chữ thường và 1 số" },
            ]}
          >
            <Input.Password placeholder="Nhập mật khẩu" />
          </Form.Item>

          <Form.Item
            name="agreement"
            valuePropName="checked"
            rules={[
              {
                validator: (_, value) => (value ? Promise.resolve() : Promise.reject(new Error("Bạn cần đồng ý với chính sách và điều khoản"))),
              },
            ]}
          >
            <Checkbox>
              Tôi đồng ý với{" "}
              <a href="#" style={{ color: "#1890ff" }}>
                chính sách và điều khoản
              </a>
            </Checkbox>
          </Form.Item>

          {error && (
            <Form.Item>
              <div
                style={{
                  padding: 12,
                  backgroundColor: "#fff2f0",
                  border: "1px solid #ffccc7",
                  borderRadius: 6,
                  color: "#cf1322",
                  marginBottom: 16,
                }}
              >
                {error}
              </div>
            </Form.Item>
          )}

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block style={{ height: 40, fontWeight: 500 }}>
              {loading ? "Đang đăng ký..." : "Đăng ký"}
            </Button>
          </Form.Item>
        </Form>

        <Text>
          Bạn đã có tài khoản? <RouterLink to="/login">Đăng nhập</RouterLink>
        </Text>
      </div>
    </div>
  );
};

export default Signin;
