'use client';

import { Task } from '@/types/task';
import TaskItem from './TaskItem';

/**
 * TaskList Component
 * Renders a list of tasks with empty state handling
 */

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onTaskComplete?: () => void;
  emptyStateMessage?: string;
}

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
  onUpdate,
  onTaskComplete,
  emptyStateMessage = "No tasks to show. Time to add some! 🎯",
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <div className="text-6xl mb-4">✨</div>
        <p className="text-xl text-gray-500 mb-2">{emptyStateMessage}</p>
        <p className="text-sm text-gray-400">
          Create your first task above to get started
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
          onComplete={onTaskComplete}
        />
      ))}
    </div>
  );
}
