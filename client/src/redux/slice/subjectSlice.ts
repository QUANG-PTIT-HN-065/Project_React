import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { FetchParams, Subjects } from "../../interface/interface";
import { api } from "../../ultils/callAPI";
import type { RootState } from "../store"; 

interface SubjectState {
  subjects: Subjects[];
  loading: boolean;
  error: string | null;
  total: number;
}

const initialState: SubjectState = {
  subjects: [],
  loading: false,
  error: null,
  total: 0,
};

//  FETCH SUBJECTS 
export const fetchSubjects = createAsyncThunk(
  "subjects/fetch",
  async (params: FetchParams) => {
    const {
      page = 1,
      limit = 5,
      search,
      status,
      sortBy = "created_at", 
      sortOrder = "desc", 
    } = params;

    const query: Record<string, string | number> = {
      _page: page,
      _limit: limit,
      _sort: sortBy,
      _order: sortOrder,
    };

    if (search) query.q = search;
    if (status) query.status = status;

    const res = await api.get("/subjects", { params: query });

    return {
      items: res.data as Subjects[],
      total: Number(res.headers["x-total-count"] || 0),
    };
  }
);

//  ADD SUBJECT 
export const addSubject = createAsyncThunk(
  "subjects/add",
  async (data: Omit<Subjects, "id">) => {
    const res = await api.post("/subjects", {
      ...data,
      created_at: new Date().toISOString(), 
    });
    return res.data as Subjects;
  }
);

//  UPDATE SUBJECT 
export const updateSubject = createAsyncThunk(
  "subjects/update",
  async ({ id, ...data }: Partial<Subjects> & { id: number }, { getState }) => {
    const state = getState() as RootState;
    const existing = state.subjects.subjects.find((s) => s.id === id);
    const safeData = { ...data, created_at: existing?.created_at };

    const res = await api.put(`/subjects/${id}`, safeData);
    return res.data as Subjects;
  }
);



//  DELETE SUBJECT 
export const deleteSubject = createAsyncThunk(
  "subjects/delete",
  async (id: number) => {
    await api.delete(`/subjects/${id}`);
    return id;
  }
);

//  SLICE 
const subjectSlice = createSlice({
  name: "subjects",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //  FETCH 
      .addCase(fetchSubjects.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSubjects.fulfilled, (state, action) => {
        state.loading = false;
        state.subjects = action.payload.items.sort(
          (a, b) =>
            new Date(b.created_at ?? "").getTime() -
            new Date(a.created_at ?? "").getTime()
        );
        state.total = action.payload.total;
      })
      .addCase(fetchSubjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || null;
      })

      //  ADD 
      .addCase(addSubject.fulfilled, (state, action) => {
        state.subjects.unshift(action.payload); // thêm lên đầu
        state.total += 1;

        state.subjects.sort(
          (a, b) =>
            new Date(b.created_at ?? "").getTime() -
            new Date(a.created_at ?? "").getTime()
        );
      })

      //  UPDATE 
      .addCase(updateSubject.fulfilled, (state, action) => {
        const idx = state.subjects.findIndex(
          (s) => s.id === action.payload.id
        );
        if (idx !== -1) state.subjects[idx] = action.payload;
      })

      //  DELETE 
      .addCase(deleteSubject.fulfilled, (state, action) => {
        state.subjects = state.subjects.filter(
          (s) => s.id !== action.payload
        );
        state.total -= 1;
      });
  },
});

export default subjectSlice.reducer;
