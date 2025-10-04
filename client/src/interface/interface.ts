export interface Users {
    id: number;
    first_name: string;
    last_name: string;
    gender: number;
    date_of_birth: string;
    address: string;
    avatar: string;
    email: string;
    password: string;
    phone_number: string;
    created_at: string;
}

export interface Subjects {
    id: number;
    subject_name: string;
    lesson_id: number[];
    status: "incomplete" | "completed";
    created_at: string;
}

export interface Lessons {
    id: number; 
    lesson_name: string;
    subject_id: number,
    time: number; 
    status: "incomplete" | "completed";
    created_at: string;
}

export interface SigninForm {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  agreement: boolean;
}

export interface LoginForm {
  email: string;
  password: string;
}

export interface AuthUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  token: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}