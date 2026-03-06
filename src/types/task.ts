export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type TaskFilter = "all" | "active" | "completed";

export interface TaskContextType {
  tasks: Task[];
  addTask: (title: string) => void;
  updateTask: (
    id: string,
    updates: Partial<Omit<Task, "id" | "createdAt">>,
  ) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  filter: TaskFilter;
  setFilter: (filter: TaskFilter) => void;
  searchValue: string;
  setSearchValue: (value: string) => void;
  filteredTasks: Task[];
  isLoading: boolean;
}
