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
  status: "completed" | "incomplete";
  created_at?: string;
}

export interface Lessons {
  id: number;
  lesson_name: string;
  subject_name: string;
  time: string;
  status: "completed" | "pending";
  created_at?: string;
}

export interface LessonState {
  data: Lessons[];
  loading: boolean;
  error: string | null;
  total: number;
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

export interface FetchParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface FetchParamsLessons {
  page?: number;
  limit?: number;
  search?: string;
  subject?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface SubjectModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (values: Omit<Subjects, "id">) => Promise<void>;
  editData?: Subjects | null;
}

export interface SidebarSubjectProps {
  activeKey: string;
  onMenuClick: (key: string) => void;
}

export interface LessonModalProps {
  open: boolean;
  onClose: () => void;
  editData: Lessons | null;
  onSave: (newLesson: Lessons) => Promise<void>;
}

export interface CourseCardProps {
  title: string;
  status: "completed" | "incomplete";
  sessions: Lessons[];
}

export interface ProtectedRouteProps {
  children: React.ReactNode;
}