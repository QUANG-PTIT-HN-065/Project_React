import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Subjects } from '../../interface/interface';

// Async thunks
export const fetchSubjects = createAsyncThunk(
  'subjects/fetchSubjects',
  async () => {
    const mockSubjects: Subjects[] = [
      
    ];
    return mockSubjects;
  }
);

export const addSubject = createAsyncThunk(
  'subjects/addSubject',
  async (subject: Omit<Subjects, 'id' | 'created_at'>) => {
    const newSubject: Subjects = {
      ...subject,
      id: Date.now(), 
      created_at: new Date().toISOString(),
    };
    return newSubject;
  }
);

export const updateSubject = createAsyncThunk(
  'subjects/updateSubject',
  async (subject: Subjects) => {
    return subject;
  }
);

export const deleteSubject = createAsyncThunk(
  'subjects/deleteSubject',
  async (id: number) => {
    return id;
  }
);

export const toggleSubjectStatus = createAsyncThunk(
  'subjects/toggleStatus',
  async ({ id, status }: { id: number; status: 'completed' | 'incomplete' }) => {
    return { id, status };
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
  searchText: '',
  statusFilter: 'all',
};

const subjectSlice = createSlice({
  name: 'subjects',
  initialState,
  reducers: {
    setSearchText: (state, action: PayloadAction<string>) => {
      state.searchText = action.payload;
      const filtered = state.subjects.filter(subject => 
        subject.subject_name.toLowerCase().includes(action.payload.toLowerCase())
      );
      if (state.statusFilter !== 'all') {
        const statusFiltered = filtered.filter(subject => 
          state.statusFilter === 'active' ? subject.status === 'completed' : subject.status === 'incomplete'
        );
        state.filteredSubjects = statusFiltered;
      } else {
        state.filteredSubjects = filtered;
      }
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.statusFilter = action.payload;
      let filtered = state.subjects.filter(subject => 
        subject.subject_name.toLowerCase().includes(state.searchText.toLowerCase())
      );
      if (action.payload !== 'all') {
        filtered = filtered.filter(subject => 
          action.payload === 'active' ? subject.status === 'completed' : subject.status === 'incomplete'
        );
      }
      state.filteredSubjects = filtered;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubjects.fulfilled, (state, action) => {
        state.loading = false;
        state.subjects = action.payload;
        state.filteredSubjects = action.payload;
      })
      .addCase(fetchSubjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch subjects';
      });

    // Add subject
    builder
      .addCase(addSubject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addSubject.fulfilled, (state, action) => {
        state.loading = false;
        state.subjects.push(action.payload);
        // Update filtered subjects
        state.filteredSubjects = state.subjects.filter(subject => 
          subject.subject_name.toLowerCase().includes(state.searchText.toLowerCase())
        );
        if (state.statusFilter !== 'all') {
          state.filteredSubjects = state.filteredSubjects.filter(subject => 
            state.statusFilter === 'active' ? subject.status === 'completed' : subject.status === 'incomplete'
          );
        }
      })
      .addCase(addSubject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to add subject';
      });

    // Update subject
    builder
      .addCase(updateSubject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSubject.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.subjects.findIndex(subject => subject.id === action.payload.id);
        if (index !== -1) {
          state.subjects[index] = action.payload;
        }
        // Update filtered subjects
        state.filteredSubjects = state.subjects.filter(subject => 
          subject.subject_name.toLowerCase().includes(state.searchText.toLowerCase())
        );
        if (state.statusFilter !== 'all') {
          state.filteredSubjects = state.filteredSubjects.filter(subject => 
            state.statusFilter === 'active' ? subject.status === 'completed' : subject.status === 'incomplete'
          );
        }
      })
      .addCase(updateSubject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update subject';
      });

    // Delete subject
    builder
      .addCase(deleteSubject.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSubject.fulfilled, (state, action) => {
        state.loading = false;
        state.subjects = state.subjects.filter(subject => subject.id !== action.payload);
        state.filteredSubjects = state.filteredSubjects.filter(subject => subject.id !== action.payload);
      })
      .addCase(deleteSubject.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to delete subject';
      });

    // Toggle status
    builder
      .addCase(toggleSubjectStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleSubjectStatus.fulfilled, (state, action) => {
        state.loading = false;
        const subject = state.subjects.find(subject => subject.id === action.payload.id);
        if (subject) {
          subject.status = action.payload.status;
        }
        state.filteredSubjects = state.subjects.filter(subject => 
          subject.subject_name.toLowerCase().includes(state.searchText.toLowerCase())
        );
        if (state.statusFilter !== 'all') {
          state.filteredSubjects = state.filteredSubjects.filter(subject => 
            state.statusFilter === 'active' ? subject.status === 'completed' : subject.status === 'incomplete'
          );
        }
      })
      .addCase(toggleSubjectStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to toggle subject status';
      });
  },
});

export const { setSearchText, setStatusFilter } = subjectSlice.actions;
export default subjectSlice.reducer;
