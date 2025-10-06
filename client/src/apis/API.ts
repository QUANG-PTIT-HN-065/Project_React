import { api } from "../ultils/callAPI";
import type { Users, LoginForm } from "../interface/interface";
import type { Subjects } from "../interface/interface";
import type { Lessons } from "../interface/interface";

const API_URL_LESSONS= "http://localhost:8080/lessons";
const API_URL_SUBJECTS = "http://localhost:8080/subjects";
const API_URL = "http://localhost:8080/users";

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


// API Môn học
export const getSubjects = async (): Promise<Subjects[]> => {
  const res = await api.get(API_URL_SUBJECTS);
  return res.data;
};


export const createSubject = async (
  subject: Omit<Subjects, "id" | "created_at">
): Promise<Subjects> => {
  const newSubject: Subjects = {
    ...subject,
    id: Date.now(),
    created_at: new Date().toISOString(),
  };
  const res = await api.post(API_URL_SUBJECTS, newSubject);
  return res.data;
};


export const editSubject = async (subject: Subjects): Promise<Subjects> => {
  const res = await api.put(`${API_URL_SUBJECTS}/${subject.id}`, subject);
  return res.data;
};


export const removeSubject = async (id: number): Promise<void> => {
  await api.delete(`${API_URL_SUBJECTS}/${id}`);
};


export const updateSubjectStatus = async (
  id: number,
  status: "completed" | "incomplete"
): Promise<Subjects> => {
  const res = await api.patch(`${API_URL_SUBJECTS}/${id}`, { status });
  return res.data;
};

// API Bài học
export const lessonApi = {
  getAll: async (): Promise<Lessons[]> => {
    const res = await api.get(API_URL_LESSONS);
    return res.data;
  },
  add: async (lesson: Omit<Lessons, "id" | "created_at">): Promise<Lessons> => {
    const newLesson = { ...lesson, created_at: new Date().toISOString(), id: Date.now() };
    const res = await api.post(API_URL_LESSONS, newLesson);
    return res.data;
  },
  update: async (lesson: Lessons): Promise<Lessons> => {
    const res = await api.put(`${API_URL_LESSONS}/${lesson.id}`, lesson);
    return res.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`${API_URL_LESSONS}/${id}`);
  },
  toggleStatus: async (id: number, status: "completed" | "incomplete"): Promise<void> => {
    await api.patch(`${API_URL_LESSONS}/${id}`, { status });
  },
};