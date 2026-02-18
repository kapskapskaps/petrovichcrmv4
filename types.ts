
export interface User {
  id: string;
  email: string;
}

export interface Lesson {
  id: string;
  userId: string;
  studentName: string;
  parentName?: string;
  studentPhone: string;
  parentPhone?: string;
  courseName: string;
  lessonNumber: number;
  startTime: string; // ISO string format
  duration: number; // in minutes
  description: string;
}

export type NewLessonSeries = {
  studentName: string;
  parentName?: string;
  studentPhone: string;
  parentPhone?: string;
  courseName: string;
  startLessonNumber: number;
  duration: 45 | 60 | 90;
  slots: {
    dayOfWeek: number; // 0 for Sunday, 1 for Monday...
    time: string; // "HH:mm"
  }[];
};
