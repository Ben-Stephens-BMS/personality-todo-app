'use client';

import { FilterView, TaskCategory } from '@/types/task';

/**
 * Filters Component
 * Provides view filters (all, active, completed) and category filters
 */

interface FiltersProps {
  currentView: FilterView;
  onViewChange: (view: FilterView) => void;
  selectedCategory: TaskCategory | 'all';
  onCategoryChange: (category: TaskCategory | 'all') => void;
  onClearCompleted: () => void;
  completedCount: number;
}

const categoryOptions: Array<{ value: TaskCategory | 'all'; label: string; emoji: string }> = [
  { value: 'all', label: 'All', emoji: '📋' },
  { value: 'personal', label: 'Personal', emoji: '🏠' },
  { value: 'work', label: 'Work', emoji: '💼' },
  { value: 'shopping', label: 'Shopping', emoji: '🛒' },
  { value: 'health', label: 'Health', emoji: '💪' },
  { value: 'creative', label: 'Creative', emoji: '🎨' },
  { value: 'learning', label: 'Learning', emoji: '📚' },
  { value: 'other', label: 'Other', emoji: '📌' },
];

export default function Filters({
  currentView,
  onViewChange,
  selectedCategory,
  onCategoryChange,
  onClearCompleted,
  completedCount,
}: FiltersProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
      {/* View Filters */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">View</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onViewChange('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              currentView === 'all'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Tasks
          </button>
          <button
            onClick={() => onViewChange('active')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              currentView === 'active'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => onViewChange('completed')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              currentView === 'completed'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Category Filters */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {categoryOptions.map((cat) => (
            <button
              key={cat.value}
              onClick={() => onCategoryChange(cat.value)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedCategory === cat.value
                  ? 'bg-purple-100 text-purple-700 border-2 border-purple-300'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border-2 border-transparent'
              }`}
            >
              <span className="mr-1">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clear Completed Button */}
      {completedCount > 0 && (
        <div className="pt-4 border-t border-gray-200">
          <button
            onClick={onClearCompleted}
            className="text-sm text-gray-600 hover:text-red-600 transition-colors"
          >
            Clear {completedCount} completed {completedCount === 1 ? 'task' : 'tasks'}
          </button>
        </div>
      )}
    </div>
  );
}
