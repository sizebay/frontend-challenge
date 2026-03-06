import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Task, TaskFilter, TaskContextType } from '../../types/task';
import { loadTasks, saveTasks, generateId } from '../../utils';
import { TaskContext } from './TaskContext';

interface TaskProviderProps {
  children: React.ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [searchValue, setSearchValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Simulate async loading for better UX
    const loadData = async () => {
      setIsLoading(true);
      // Small delay to show loading state (remove in production if localStorage is fast)
      await new Promise(resolve => setTimeout(resolve, 300));
      const loadedTasks = loadTasks();
      setTasks(loadedTasks);
      setIsLoading(false);
      setIsInitialized(true); // Mark as initialized after loading
    };
    loadData();
  }, []);

  useEffect(() => {
    // Only save after initial load is complete
    if (isInitialized) {
      saveTasks(tasks);
    }
  }, [tasks, isInitialized]);

  const addTask = useCallback((title: string) => {
    const newTask: Task = {
      id: generateId(),
      title: title.trim(),
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date() }
          : task
      )
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, updatedAt: new Date() }
          : task
      )
    );
  }, []);

  const filteredTasks = useMemo(() => {
    let result = tasks;

    // Apply filter
    if (filter === 'active') {
      result = result.filter(task => !task.completed);
    } else if (filter === 'completed') {
      result = result.filter(task => task.completed);
    }

    // Apply search
    if (searchValue.trim()) {
      result = result.filter(task =>
        task.title.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    return result;
  }, [tasks, filter, searchValue]);

  const value: TaskContextType = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    filter,
    setFilter,
    searchValue,
    setSearchValue,
    filteredTasks,
    isLoading,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
