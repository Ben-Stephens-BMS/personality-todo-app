/**
 * Core types for the Personality Todo App
 * Defines the task model and related enums
 */

export type TaskStatus = 'active' | 'completed';

export type TaskPriority = 'low' | 'medium' | 'high';

export type TaskCategory =
  | 'personal'
  | 'work'
  | 'shopping'
  | 'health'
  | 'creative'
  | 'learning'
  | 'other';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  category: TaskCategory;
  priority: TaskPriority;
  createdAt: string;
  updatedAt: string;
}

export type FilterView = 'all' | 'active' | 'completed';
