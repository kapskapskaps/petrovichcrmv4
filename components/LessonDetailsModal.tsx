
import React, { useState } from 'react';
// FIX: Corrected date-fns imports by using default imports from submodules for functions causing errors.
import { format } from 'date-fns';
import parseISO from 'date-fns/parseISO';
import { Lesson } from '../types';
import { TelegramIcon, XIcon } from './icons';

interface LessonDetailsModalProps {
  lesson: Lesson;
  onClose: () => void;
  onSave: (lesson: Lesson) => void;
}

const LessonDetailsModal: React.FC<LessonDetailsModalProps> = ({ lesson, onClose, onSave }) => {
  const [description, setDescription] = useState(lesson.description);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    onSave({ ...lesson, description });
    // In a real app, you would wait for the promise to resolve before setting isSaving to false.
    // Here, we assume success is immediate after calling onSave.
    setIsSaving(false);
    onClose();
  };
  
  const formatPhoneNumber = (phone: string) => `+${phone.replace(/\D/g, '')}`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg">
        <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Lesson Details</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <p><strong>Student:</strong> {lesson.studentName}</p>
          {lesson.parentName && <p><strong>Parent:</strong> {lesson.parentName}</p>}
          <p><strong>Course:</strong> {lesson.courseName} (Lesson #{lesson.lessonNumber})</p>
          <p><strong>Date:</strong> {format(parseISO(lesson.startTime), 'EEEE, MMMM d, yyyy')}</p>
          <p><strong>Time:</strong> {format(parseISO(lesson.startTime), 'p')} ({lesson.duration} min)</p>
          
          <div className="space-y-2">
            <p><strong>Contacts:</strong></p>
            <div className="flex items-center gap-4">
                <span>Student: {lesson.studentPhone}</span>
                <a href={`https://t.me/${formatPhoneNumber(lesson.studentPhone)}`} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-400">
                    <TelegramIcon className="w-6 h-6" />
                </a>
            </div>
             {lesson.parentPhone && (
                <div className="flex items-center gap-4">
                    <span>Parent: {lesson.parentPhone}</span>
                     <a href={`https://t.me/${formatPhoneNumber(lesson.parentPhone)}`} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-400">
                        <TelegramIcon className="w-6 h-6" />
                    </a>
                </div>
            )}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-1">Notes for this lesson:</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              placeholder="Add notes about homework, student progress, etc."
            />
          </div>

        </div>
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-t dark:border-gray-700 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded border dark:border-gray-600">Cancel</button>
          <button onClick={handleSave} disabled={isSaving} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300">
            {isSaving ? 'Saving...' : 'Save Notes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonDetailsModal;