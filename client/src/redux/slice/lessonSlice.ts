import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Lessons, LessonState, FetchParamsLessons } from "../../interface/interface";
import { api } from "../../ultils/callAPI";
import type { RootState } from "../store";

//  FETCH LESSONS 
export const fetchLessons = createAsyncThunk(
  "lessons/fetch",
  async (params: FetchParamsLessons) => {
    const {
      page = 1,
      limit = 5,
      search,
      subject,
      sortBy = "created_at",
      sortOrder = "desc",
    } = params;

    const query: Record<string, string | number> = {
      _page: page,
      _limit: limit,
    };

    if (search) query.q = search;
    if (subject && subject !== "all") query.subject_name = subject;
    if (sortBy) query._sort = sortBy;
    if (sortOrder) query._order = sortOrder;

    const res = await api.get("/lessons", { params: query });
    return {
      items: res.data as Lessons[],
      total: Number(res.headers["x-total-count"] || 0),
    };
  }
);

//  ADD LESSON 
export const addLesson = createAsyncThunk(
  "lessons/add",
  async (data: Omit<Lessons, "id">) => {
    const res = await api.post("/lessons", {
      ...data,
      created_at: new Date().toISOString(),
    });
    return res.data as Lessons;
  }
);

//  UPDATE LESSON 
export const updateLesson = createAsyncThunk(
  "lessons/update",
  async ({ id, ...data }: Partial<Lessons> & { id: number }, { getState }) => {
    const state = getState() as RootState;
    const existing = state.lessons.data.find((l) => l.id === id);

    const res = await api.put(`/lessons/${id}`, {
      ...data,
      created_at: existing?.created_at ?? new Date().toISOString(), 
    });

    return res.data as Lessons;
  }
);


//  DELETE LESSON 
export const deleteLesson = createAsyncThunk(
  "lessons/delete",
  async (id: number) => {
    await api.delete(`/lessons/${id}`);
    return id;
  }
);

//  SLICE 
const initialState: LessonState = {
  data: [],
  loading: false,
  error: null,
  total: 0,
};

const lessonSlice = createSlice({
  name: "lessons",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchLessons.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchLessons.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(fetchLessons.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || null;
      })

      // ADD
      .addCase(addLesson.fulfilled, (state, action) => {
        state.data.unshift(action.payload);
        state.total += 1;
      })

      // UPDATE 
      .addCase(updateLesson.fulfilled, (state, action) => {
        const idx = state.data.findIndex((l) => l.id === action.payload.id);
        if (idx !== -1) {
          const oldCreatedAt = state.data[idx].created_at;
          state.data[idx] = { ...action.payload, created_at: oldCreatedAt };
        }
      })

      // DELETE
      .addCase(deleteLesson.fulfilled, (state, action) => {
        state.data = state.data.filter((l) => l.id !== action.payload);
        state.total -= 1;
      });
  },
});

export default lessonSlice.reducer;
