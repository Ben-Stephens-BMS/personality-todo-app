'use client';

import { useMemo, useState } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { FilterView, TaskCategory } from '@/types/task';
import Header from '@/components/Header';
import AddTaskForm from '@/components/AddTaskForm';
import Filters from '@/components/Filters';
import TaskList from '@/components/TaskList';

/**
 * Main Page Component
 * Orchestrates all components and manages filter state
 */

export default function Home() {
  const {
    tasks,
    isLoaded,
    addTask,
    updateTask,
    toggleTaskStatus,
    deleteTask,
    clearCompleted,
    getTaskCounts,
  } = useTasks();

  const [currentView, setCurrentView] = useState<FilterView>('all');
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'all'>('all');
  const [showConfetti, setShowConfetti] = useState(false);

  // Filter tasks based on current view and selected category
  const filteredTasks = useMemo(() => {
    let filtered = tasks;

    // Filter by status
    if (currentView === 'active') {
      filtered = filtered.filter((task) => task.status === 'active');
    } else if (currentView === 'completed') {
      filtered = filtered.filter((task) => task.status === 'completed');
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((task) => task.category === selectedCategory);
    }

    return filtered;
  }, [tasks, currentView, selectedCategory]);

  // Get task counts for header
  const { active, completed } = getTaskCounts();

  // Trigger confetti animation
  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  // Show loading state
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-200 border-t-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  // Get empty state message based on current filters
  const getEmptyStateMessage = () => {
    if (currentView === 'active' && selectedCategory === 'all') {
      return "No active tasks! You're all caught up! 🎉";
    }
    if (currentView === 'completed' && selectedCategory === 'all') {
      return "No completed tasks yet. Start checking off those to-dos! ✅";
    }
    if (selectedCategory !== 'all') {
      return `No ${selectedCategory} tasks to show. Try a different category! 🔍`;
    }
    return "No tasks yet. Let's create your first one! 🚀";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                backgroundColor: ['#9333ea', '#ec4899', '#f43f5e', '#8b5cf6'][
                  Math.floor(Math.random() * 4)
                ],
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <Header activeCount={active} completedCount={completed} />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Add Task Form */}
        <AddTaskForm onAddTask={addTask} />

        {/* Filters */}
        <Filters
          currentView={currentView}
          onViewChange={setCurrentView}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onClearCompleted={clearCompleted}
          completedCount={completed}
        />

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTaskStatus}
          onDelete={deleteTask}
          onUpdate={updateTask}
          onTaskComplete={triggerConfetti}
          emptyStateMessage={getEmptyStateMessage()}
        />

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>Made with ✨ and mindfulness</p>
          <p className="mt-1">TaskFlow - Your personal productivity companion</p>
        </footer>
      </main>
    </div>
  );
}
