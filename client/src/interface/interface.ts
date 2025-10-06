export interface Users {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  agreement?: boolean;
  gender?: number;
  date_of_birth?: string;
  address?: string;
  avatar?: string;
  created_at: string;
  role?: "admin" | "user";   
  isAdmin?: boolean;       
}

export interface Subjects {
  id: number;
  subject_name: string;
  created_at?: string;
  status: "completed" | "incomplete";
}

export interface Lessons {
  id: number;
  lesson_name: string;
  time: string;
  subject_name: string;
  status: "completed" | "incomplete";
  created_at?: string;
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
