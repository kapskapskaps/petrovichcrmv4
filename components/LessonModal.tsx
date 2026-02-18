
import React, { useState } from 'react';
import { NewLessonSeries, User } from '../types';
import { createLessonSeries } from '../services/lessonService';
import { PlusIcon, XIcon } from './icons';

interface LessonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLessonsCreated: () => void;
  user: User;
}

const weekDaysOptions = [
  { value: 1, label: 'Monday' },
  { value: 2, label: 'Tuesday' },
  { value: 3, label: 'Wednesday' },
  { value: 4, label: 'Thursday' },
  { value: 5, label: 'Friday' },
  { value: 6, label: 'Saturday' },
  { value: 0, label: 'Sunday' },
];

const LessonModal: React.FC<LessonModalProps> = ({ isOpen, onClose, onLessonsCreated, user }) => {
  const [formData, setFormData] = useState<NewLessonSeries>({
    studentName: '',
    parentName: '',
    studentPhone: '',
    parentPhone: '',
    courseName: '',
    startLessonNumber: 1,
    duration: 60,
    slots: [{ dayOfWeek: 1, time: '10:00' }],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === 'startLessonNumber' ? parseInt(value) : value }));
  };

  const handleSlotChange = (index: number, field: 'dayOfWeek' | 'time', value: string | number) => {
    const newSlots = [...formData.slots];
    newSlots[index] = { ...newSlots[index], [field]: field === 'dayOfWeek' ? Number(value) : value };
    setFormData(prev => ({ ...prev, slots: newSlots }));
  };

  const addSlot = () => {
    setFormData(prev => ({
      ...prev,
      slots: [...prev.slots, { dayOfWeek: 1, time: '12:00' }],
    }));
  };

  const removeSlot = (index: number) => {
    if (formData.slots.length > 1) {
      setFormData(prev => ({
        ...prev,
        slots: prev.slots.filter((_, i) => i !== index),
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createLessonSeries(formData, user);
      onLessonsCreated();
      onClose();
    } catch (error) {
      console.error('Failed to create lesson series:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Create New Lesson Series</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="studentName" value={formData.studentName} onChange={handleInputChange} placeholder="Student Name" required className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600" />
            <input name="parentName" value={formData.parentName} onChange={handleInputChange} placeholder="Parent Name (optional)" className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600" />
            <input name="studentPhone" value={formData.studentPhone} onChange={handleInputChange} placeholder="Student Phone" required className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600" />
            <input name="parentPhone" value={formData.parentPhone} onChange={handleInputChange} placeholder="Parent Phone (optional)" className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600" />
            <input name="courseName" value={formData.courseName} onChange={handleInputChange} placeholder="Course Name" required className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600" />
            <input type="number" name="startLessonNumber" value={formData.startLessonNumber} onChange={handleInputChange} placeholder="First Lesson #" required className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Duration</label>
            <select name="duration" value={formData.duration} onChange={handleInputChange} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600">
              <option value="45">45 minutes</option>
              <option value="60">60 minutes</option>
              <option value="90">90 minutes</option>
            </select>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">Weekly Schedule</h3>
            {formData.slots.map((slot, index) => (
              <div key={index} className="flex items-center gap-2">
                <select value={slot.dayOfWeek} onChange={(e) => handleSlotChange(index, 'dayOfWeek', e.target.value)} className="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600">
                  {weekDaysOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
                <input type="time" value={slot.time} onChange={(e) => handleSlotChange(index, 'time', e.target.value)} className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600" />
                <button type="button" onClick={() => removeSlot(index)} className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-full" disabled={formData.slots.length <= 1}>
                  <XIcon className="w-5 h-5"/>
                </button>
              </div>
            ))}
            <button type="button" onClick={addSlot} className="flex items-center gap-2 text-sm text-blue-600 hover:underline">
              <PlusIcon className="w-4 h-4"/>
              Add another lesson time
            </button>
          </div>
          <p className="text-xs text-gray-500">This will generate 52 lessons for each time slot for the year ahead.</p>
          <div className="pt-4 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border dark:border-gray-600">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300">
              {isSubmitting ? 'Generating...' : 'Generate Lessons'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LessonModal;
