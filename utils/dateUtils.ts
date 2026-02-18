
// FIX: Corrected date-fns imports by using default imports from submodules for functions causing errors.
import {
  format,
  addDays,
  isSameDay,
  isToday,
  getHours,
  getMinutes,
} from 'date-fns';
import startOfWeek from 'date-fns/startOfWeek';
import parse from 'date-fns/parse';

export const getWeekDays = (currentDate: Date): Date[] => {
  const start = startOfWeek(currentDate, { weekStartsOn: 1 }); // Monday start
  return Array.from({ length: 7 }).map((_, i) => addDays(start, i));
};

export const formatWeekHeader = (currentDate: Date): string => {
  const start = startOfWeek(currentDate, { weekStartsOn: 1 });
  const end = addDays(start, 6);
  const startMonth = format(start, 'MMMM');
  const endMonth = format(end, 'MMMM');
  
  if (startMonth === endMonth) {
    return `${format(start, 'd')} - ${format(end, 'd MMMM yyyy')}`;
  }
  return `${format(start, 'd MMMM')} - ${format(end, 'd MMMM yyyy')}`;
};

export const isCurrentDay = (day: Date): boolean => {
  return isToday(day);
};

export const timeSlots: string[] = Array.from({ length: 15 }, (_, i) => {
  const hour = 8 + i;
  return `${hour.toString().padStart(2, '0')}:00`;
});

export const calculateLessonPosition = (lessonStartTime: Date, lessonDuration: number) => {
  const startHour = getHours(lessonStartTime);
  const startMinute = getMinutes(lessonStartTime);

  const CALENDAR_START_HOUR = 8;
  const pixelsPerHour = 60; // Assuming 1 hour = 60px height for simplicity
  
  const top = ((startHour - CALENDAR_START_HOUR) * pixelsPerHour) + (startMinute / 60 * pixelsPerHour);
  const height = (lessonDuration / 60) * pixelsPerHour;

  return { top, height };
};