import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Subjects } from "../../interface/interface";
import {
  getSubjects,
  createSubject,
  editSubject,
  removeSubject,
  updateSubjectStatus,
} from "../../apis/API";

export const fetchSubjects = createAsyncThunk("subjects/fetch", async () => {
  return await getSubjects();
});

export const addSubject = createAsyncThunk(
  "subjects/add",
  async (subject: Omit<Subjects, "id" | "created_at">) => {
    return await createSubject(subject);
  }
);

export const updateSubject = createAsyncThunk(
  "subjects/update",
  async (subject: Subjects) => {
    return await editSubject(subject);
  }
);

export const deleteSubject = createAsyncThunk(
  "subjects/delete",
  async (id: number) => {
    await removeSubject(id);
    return id;
  }
);

export const toggleSubjectStatus = createAsyncThunk(
  "subjects/toggleStatus",
  async ({ id, status }: { id: number; status: "completed" | "incomplete" }) => {
    return await updateSubjectStatus(id, status);
  }
);

interface SubjectState {
  subjects: Subjects[];
  filteredSubjects: Subjects[];
  loading: boolean;
  error: string | null;
  searchText: string;
  statusFilter: string;
}

const initialState: SubjectState = {
  subjects: [],
  filteredSubjects: [],
  loading: false,
  error: null,
  searchText: "",
  statusFilter: "all",
};

const subjectSlice = createSlice({
  name: "subjects",
  initialState,
  reducers: {
    setSearchText: (state, action: PayloadAction<string>) => {
      state.searchText = action.payload;
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.statusFilter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubjects.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSubjects.fulfilled, (state, action) => {
        state.loading = false;
        state.subjects = action.payload;
        state.filteredSubjects = action.payload;
      })
      .addCase(fetchSubjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Fetch failed";
      })
      .addCase(addSubject.fulfilled, (state, action) => {
        state.subjects.push(action.payload);
      })
      .addCase(updateSubject.fulfilled, (state, action) => {
        const idx = state.subjects.findIndex((s) => s.id === action.payload.id);
        if (idx !== -1) state.subjects[idx] = action.payload;
      })
      .addCase(deleteSubject.fulfilled, (state, action) => {
        state.subjects = state.subjects.filter((s) => s.id !== action.payload);
      })
      .addCase(toggleSubjectStatus.fulfilled, (state, action) => {
        const idx = state.subjects.findIndex((s) => s.id === action.payload.id);
        if (idx !== -1) state.subjects[idx] = action.payload;
      });
  },
});

export const { setSearchText, setStatusFilter } = subjectSlice.actions;
export default subjectSlice.reducer;
