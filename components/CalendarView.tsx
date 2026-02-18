
import React, { useState, useEffect, useCallback } from 'react';
// FIX: Corrected date-fns imports by using default imports from submodules for functions causing errors.
import {
  format,
  addWeeks,
  getDay,
  isSameDay,
} from 'date-fns';
import subWeeks from 'date-fns/subWeeks';
import parseISO from 'date-fns/parseISO';
import {
  getWeekDays,
  formatWeekHeader,
  isCurrentDay,
  timeSlots,
  calculateLessonPosition,
} from '../utils/dateUtils';
import { fetchLessons, updateLesson } from '../services/lessonService';
import { Lesson, User } from '../types';
import { ChevronLeftIcon, ChevronRightIcon, LogOutIcon, PlusIcon } from './icons';
import LessonModal from './LessonModal';
import LessonDetailsModal from './LessonDetailsModal';

interface CalendarViewProps {
  user: User;
  onLogout: () => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ user, onLogout }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const weekDays = getWeekDays(currentDate);

  const loadLessons = useCallback(() => {
    setLoading(true);
    fetchLessons(user.id, currentDate)
      .then(setLessons)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [user.id, currentDate]);

  useEffect(() => {
    loadLessons();
  }, [loadLessons]);

  const handleUpdateLesson = async (updatedLesson: Lesson) => {
    try {
      await updateLesson(updatedLesson);
      setLessons(prev => prev.map(l => l.id === updatedLesson.id ? updatedLesson : l));
      setSelectedLesson(null);
    } catch(e) {
      console.error("Failed to update lesson", e);
    }
  };

  return (
    <div className="flex flex-col h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <header className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Tutor CRM</h1>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentDate(subWeeks(currentDate, 1))} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
              <ChevronLeftIcon className="w-6 h-6" />
            </button>
            <button onClick={() => setCurrentDate(addWeeks(currentDate, 1))} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
              <ChevronRightIcon className="w-6 h-6" />
            </button>
            <button onClick={() => setCurrentDate(new Date())} className="px-4 py-2 text-sm font-semibold rounded-md border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800">
              Today
            </button>
          </div>
          <h2 className="text-xl font-semibold text-gray-600 dark:text-gray-300">{formatWeekHeader(currentDate)}</h2>
        </div>
        <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">{user.email}</span>
            <button onClick={onLogout} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 rounded-md border border-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
              <LogOutIcon className="w-4 h-4"/>
              Logout
            </button>
        </div>
      </header>
      
      <div className="flex-grow overflow-auto relative">
        <div className="grid grid-cols-[auto_1fr] h-full">
          {/* Time Gutter */}
          <div className="pr-2">
            {timeSlots.map(time => (
              <div key={time} className="h-[60px] text-right text-xs text-gray-400 relative -top-2">
                {time}
              </div>
            ))}
          </div>
          
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-px bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
            {weekDays.map(day => (
              <div key={day.toISOString()} className="bg-white dark:bg-gray-800 relative">
                <div className={`p-2 border-b border-gray-200 dark:border-gray-700 text-center ${isCurrentDay(day) ? 'text-red-500' : ''}`}>
                  <p className="text-sm">{format(day, 'EEE')}</p>
                  <p className={`text-2xl font-bold ${isCurrentDay(day) ? 'bg-red-500 text-white' : 'bg-transparent'} rounded-full w-10 h-10 mx-auto flex items-center justify-center`}>
                    {format(day, 'd')}
                  </p>
                </div>

                {/* Lessons for this day */}
                <div className="relative h-full">
                  {lessons
                    .filter(lesson => isSameDay(parseISO(lesson.startTime), day))
                    .map(lesson => {
                      const { top, height } = calculateLessonPosition(parseISO(lesson.startTime), lesson.duration);
                      return (
                        <div
                          key={lesson.id}
                          className="absolute left-1 right-1 p-2 rounded-lg bg-blue-100 dark:bg-blue-900 border-l-4 border-blue-500 cursor-pointer hover:opacity-80 transition-opacity"
                          style={{ top: `${top}px`, height: `${height}px` }}
                          onClick={() => setSelectedLesson(lesson)}
                        >
                          <p className="font-bold text-sm text-blue-800 dark:text-blue-200">{lesson.studentName}</p>
                          <p className="text-xs text-blue-600 dark:text-blue-300">{lesson.courseName}</p>
                        </div>
                      );
                    })}
                </div>

                {/* Time slot lines */}
                {timeSlots.slice(1).map(time => (
                  <div key={`line-${time}`} className="absolute w-full border-t border-gray-200 dark:border-gray-700" style={{top: `${(parseInt(time) - 8) * 60}px`}}></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => setCreateModalOpen(true)}
        className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <PlusIcon className="w-8 h-8" />
      </button>

      {isCreateModalOpen && (
        <LessonModal 
          isOpen={isCreateModalOpen} 
          onClose={() => setCreateModalOpen(false)} 
          onLessonsCreated={loadLessons}
          user={user}
        />
      )}
      {selectedLesson && (
        <LessonDetailsModal 
          lesson={selectedLesson} 
          onClose={() => setSelectedLesson(null)}
          onSave={handleUpdateLesson}
        />
      )}
    </div>
  );
};

export default CalendarView;