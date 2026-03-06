import type { Task } from "../types";

const STORAGE_KEY = "sizebay-tasks";

/**
 * Loads tasks from localStorage
 * @returns Array of tasks with parsed dates, or empty array if loading fails
 */
export const loadTasks = (): Task[] => {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);
    if (!storedTasks) return [];

    const tasks = JSON.parse(storedTasks);
    return tasks.map((task: Task) => ({
      ...task,
      createdAt: new Date(task.createdAt),
      updatedAt: new Date(task.updatedAt),
    }));
  } catch (error) {
    // Silently fail and return empty array - storage errors shouldn't break the app
    if (process.env.NODE_ENV === "development") {
      // Only log in development
      console.warn("Failed to load tasks from localStorage:", error);
    }
    return [];
  }
};

/**
 * Saves tasks to localStorage
 * @param tasks - Array of tasks to save
 */
export const saveTasks = (tasks: Task[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    // Silently fail - storage errors shouldn't break the app
    if (process.env.NODE_ENV === "development") {
      // Only log in development
      console.warn("Failed to save tasks to localStorage:", error);
    }
  }
};

/**
 * Generates a unique ID for a task
 * @returns Unique string ID based on timestamp and random string
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};
