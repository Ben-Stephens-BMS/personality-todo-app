'use client';

import { useState, useEffect, useCallback } from 'react';
import { Task, TaskStatus, TaskCategory, TaskPriority } from '@/types/task';

/**
 * Custom hook for managing tasks with localStorage persistence
 * Handles all CRUD operations and syncs with localStorage
 */

const STORAGE_KEY = 'personality-todo-tasks';

// Helper function to generate unique IDs
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Helper to get initial tasks from localStorage
const getStoredTasks = (): Task[] => {
  if (typeof window === 'undefined') return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading tasks from localStorage:', error);
    return [];
  }
};

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const storedTasks = getStoredTasks();
    setTasks(storedTasks);
    setIsLoaded(true);
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (isLoaded && typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
      }
    }
  }, [tasks, isLoaded]);

  // Create a new task
  const addTask = useCallback(
    (
      title: string,
      description: string,
      category: TaskCategory,
      priority: TaskPriority
    ) => {
      const newTask: Task = {
        id: generateId(),
        title,
        description,
        status: 'active',
        category,
        priority,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setTasks((prev) => [newTask, ...prev]);
      return newTask;
    },
    []
  );

  // Update an existing task
  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      )
    );
  }, []);

  // Toggle task status between active and completed
  const toggleTaskStatus = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'active' ? 'completed' : 'active',
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );
  }, []);

  // Delete a task
  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  // Clear all completed tasks
  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((task) => task.status !== 'completed'));
  }, []);

  // Get task counts
  const getTaskCounts = useCallback(() => {
    const active = tasks.filter((t) => t.status === 'active').length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    return { active, completed, total: tasks.length };
  }, [tasks]);

  return {
    tasks,
    isLoaded,
    addTask,
    updateTask,
    toggleTaskStatus,
    deleteTask,
    clearCompleted,
    getTaskCounts,
  };
};
