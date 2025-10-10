import type { Lessons } from "../interface/interface";
import type { Subjects } from "../interface/interface";

export const sortData = (data: Lessons[] | Subjects[] ) => {
    return [...data].sort((a, b) => {
      const timeA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const timeB = b.created_at ? new Date(b.created_at).getTime() : 0;
      return timeB - timeA;
    });
  };