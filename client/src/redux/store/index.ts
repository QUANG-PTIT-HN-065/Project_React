import { configureStore } from '@reduxjs/toolkit';
import subjectReducer from '../slice/subjectSlice';
import authReducer from '../slice/authSlice';
import lessonReducer from "../slice/lessonSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    subjects: subjectReducer,
    lessons: lessonReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
