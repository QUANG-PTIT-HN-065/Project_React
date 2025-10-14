import { api } from "../ultils/callAPI";
import type { Users, LoginForm } from "../interface/interface";



const API_URL = "/users";

// Tài khoản admin cứng
const ADMIN_ACCOUNT: Users = {
  id: 0,
  first_name: "Super",
  last_name: "Admin",
  email: "admin@system.com",
  password: "Admin123",
  role: "admin",
  created_at: new Date().toISOString(),
};

// API Người dùng
export const registerUser = async (user: Users) => {
  const newUser = {
    ...user,
    created_at: new Date().toISOString(),
    role: "user",
  };
  const res = await api.post(API_URL, newUser);
  return res.data as Users;
};


export const loginUserApi = async (data: LoginForm) => {
  if (
    data.email === ADMIN_ACCOUNT.email &&
    data.password === ADMIN_ACCOUNT.password
  ) {
    return ADMIN_ACCOUNT;
  }

  const res = await api.get(`${API_URL}?email=${encodeURIComponent(data.email)}`);
  const user = res.data[0] as Users | undefined;

  if (!user || user.password !== data.password) {
    throw new Error("Email hoặc mật khẩu không đúng");
  }

  return {
    ...user,
    created_at: user.created_at || new Date().toISOString(),
    role: user.role || "user",
  } as Users;
};

