import React, { useEffect } from "react";
import { Form, Input, Button, Typography, message, Checkbox } from "antd";
import type { ValidateErrorEntity } from "rc-field-form/lib/interface";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import type { LoginForm } from "../interface/interface";
import { useAppSelector, useAppDispatch } from "../hooks/hook";
import { loginUser, clearError } from "../redux/slice/authSlice";

const { Title, Text } = Typography;

const Login: React.FC = () => {
  const [form] = Form.useForm<LoginForm>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === "admin") {
        sessionStorage.setItem("page", "subject");
        localStorage.setItem("status", "admin");
        navigate("/subjects");
      } else {
        localStorage.setItem("status", "user")
        navigate("/home");
      }
    }
  }, [isAuthenticated, user, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const onFinish = async (values: LoginForm) => {
    try {
      await dispatch(loginUser(values)).unwrap();
      message.success("Đăng nhập thành công!");
    } catch (err: unknown) {
      if (err instanceof Error) {
        message.error(err.message || "Đăng nhập thất bại");
      }
    }
  };

  const onFinishFailed = (errorInfo: ValidateErrorEntity<LoginForm>) => {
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
        <Title className="titleLogin" level={1} style={{ marginBottom: 8 }}>
          Đăng nhập
        </Title>
        <Text type="secondary">Đăng nhập vào tài khoản của bạn</Text>

        <Form name="login" form={form} layout="vertical" onFinish={onFinish} onFinishFailed={onFinishFailed} style={{ marginTop: 24, textAlign: "left" }}>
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

          <Form.Item name="password" label="Mật khẩu" rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}>
            <Input.Password placeholder="Nhập mật khẩu" />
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

          <div className="mb-5">
            <Checkbox>Nhớ tài khoản</Checkbox>
            <RouterLink to="/" style={{ float: "right" }}>Quên mật khẩu?</RouterLink>
          </div>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} block style={{ height: 40, fontWeight: 500 }}>
              {loading ? "Đang đăng nhập..." : "Đăng nhập"}
            </Button>
          </Form.Item>
        </Form>

        <Text>
          Chưa có tài khoản? <RouterLink to="/signin">Đăng ký ngay</RouterLink>
        </Text>
      </div>
    </div>
  );
};

export default Login;
