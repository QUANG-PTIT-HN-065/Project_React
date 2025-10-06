// src/redux/slice/lessonSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Lessons } from "../../interface/interface";
import { lessonApi } from "../../apis/API";

export const fetchLessons = createAsyncThunk("lessons/fetchAll", async () => {
  return await lessonApi.getAll();
});

export const addLesson = createAsyncThunk("lessons/add", async (lesson: Omit<Lessons, "id" | "created_at">) => {
  return await lessonApi.add(lesson);
});

export const updateLesson = createAsyncThunk("lessons/update", async (lesson: Lessons) => {
  return await lessonApi.update(lesson);
});

export const deleteLesson = createAsyncThunk("lessons/delete", async (id: number) => {
  await lessonApi.delete(id);
  return id;
});

export const toggleStatus = createAsyncThunk(
  "lessons/toggleStatus",
  async ({ id, status }: { id: number; status: "completed" | "incomplete" }) => {
    await lessonApi.toggleStatus(id, status);
    return { id, status };
  }
);

interface LessonState {
  data: Lessons[];
  loading: boolean;
  error: string | null;
}

const initialState: LessonState = {
  data: [],
  loading: false,
  error: null,
};

const lessonSlice = createSlice({
  name: "lessons",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // getAll
      .addCase(fetchLessons.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLessons.fulfilled, (state, action: PayloadAction<Lessons[]>) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchLessons.rejected, (state) => {
        state.loading = false;
        state.error = "Không tải được bài học";
      })
      // add
      .addCase(addLesson.fulfilled, (state, action: PayloadAction<Lessons>) => {
        state.data.push(action.payload);
      })
      // update
      .addCase(updateLesson.fulfilled, (state, action: PayloadAction<Lessons>) => {
        state.data = state.data.map((l) => (l.id === action.payload.id ? action.payload : l));
      })
      // delete
      .addCase(deleteLesson.fulfilled, (state, action: PayloadAction<number>) => {
        state.data = state.data.filter((l) => l.id !== action.payload);
      })
      // toggle status
      .addCase(toggleStatus.fulfilled, (state, action) => {
        const { id, status } = action.payload;
        state.data = state.data.map((l) => (l.id === id ? { ...l, status } : l));
      });
  },
});

export default lessonSlice.reducer;
