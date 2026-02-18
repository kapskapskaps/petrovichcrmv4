
import { v4 as uuidv4 } from 'uuid';
// FIX: Corrected date-fns imports by using default imports from submodules for functions causing errors.
import {
  endOfWeek,
  addDays,
} from 'date-fns';
import startOfWeek from 'date-fns/startOfWeek';
import set from 'date-fns/set';
import parseISO from 'date-fns/parseISO';
import { Lesson, NewLessonSeries, User } from '../types';

const STORAGE_KEY = 'tutor_crm_lessons';

const getLessonsFromStorage = (): Lesson[] => {
  try {
    const lessons = localStorage.getItem(STORAGE_KEY);
    return lessons ? JSON.parse(lessons) : [];
  } catch (error) {
    console.error("Failed to parse lessons from localStorage", error);
    return [];
  }
};

const saveLessonsToStorage = (lessons: Lesson[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons));
};

// Simulate network delay
const withDelay = <T,>(data: T): Promise<T> =>
  new Promise(resolve => setTimeout(() => resolve(data), 500));


export const fetchLessons = async (userId: string, week: Date): Promise<Lesson[]> => {
  const allLessons = getLessonsFromStorage();
  const start = startOfWeek(week, { weekStartsOn: 1 });
  const end = endOfWeek(week, { weekStartsOn: 1 });

  const userLessons = allLessons.filter(lesson => {
    if (lesson.userId !== userId) return false;
    const lessonDate = parseISO(lesson.startTime);
    return lessonDate >= start && lessonDate <= end;
  });
  
  return withDelay(userLessons);
};

export const createLessonSeries = async (series: NewLessonSeries, user: User): Promise<Lesson[]> => {
  const allLessons = getLessonsFromStorage();
  const newLessons: Lesson[] = [];

  const firstMonday = startOfWeek(new Date(), { weekStartsOn: 1 });

  series.slots.forEach(slot => {
    for (let i = 0; i < 52; i++) {
      const weekOffset = i * 7;
      const lessonDay = addDays(firstMonday, slot.dayOfWeek - 1 + weekOffset);
      const [hours, minutes] = slot.time.split(':').map(Number);
      
      const startTime = set(lessonDay, { hours, minutes, seconds: 0, milliseconds: 0 });

      const newLesson: Lesson = {
        id: uuidv4(),
        userId: user.id,
        studentName: series.studentName,
        parentName: series.parentName,
        studentPhone: series.studentPhone,
        parentPhone: series.parentPhone,
        courseName: series.courseName,
        lessonNumber: series.startLessonNumber + i,
        startTime: startTime.toISOString(),
        duration: series.duration,
        description: '', // Initial description is empty
      };
      newLessons.push(newLesson);
    }
  });

  const updatedLessons = [...allLessons, ...newLessons];
  saveLessonsToStorage(updatedLessons);

  return withDelay(newLessons);
};

export const updateLesson = async (updatedLesson: Lesson): Promise<Lesson> => {
    let allLessons = getLessonsFromStorage();
    const index = allLessons.findIndex(l => l.id === updatedLesson.id);
    if (index !== -1) {
        allLessons[index] = updatedLesson;
        saveLessonsToStorage(allLessons);
        return withDelay(updatedLesson);
    }
    throw new Error('Lesson not found');
};