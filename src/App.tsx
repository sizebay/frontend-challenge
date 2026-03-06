import React, { useState } from "react";
import { Modal } from "./components/Modal";
import { Header } from "./components/Header";
import { ProgressBar } from "./components/ProgressBar";
import { FilterBar } from "./components/FilterBar";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { TaskListSkeleton } from "./components/TaskListSkeleton";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { TaskProvider } from "./contexts/TaskContext";
import { useTaskContext } from "./hooks/useTaskContext";

function TodoApp() {
  const { tasks, addTask, toggleTask, updateTask, deleteTask, filter, setFilter, searchValue, setSearchValue, filteredTasks, isLoading } = useTaskContext();
  const [clearSelection, setClearSelection] = useState<(() => void) | null>(null);

  const completedCount = tasks.filter(task => task.completed).length;

  // Limpa seleção ao trocar filtros
  React.useEffect(() => {
    if (clearSelection) {
      clearSelection();
    }
  }, [filter, clearSelection]);

  // Limpa seleção ao buscar
  React.useEffect(() => {
    if (searchValue && clearSelection) {
      clearSelection();
    }
  }, [searchValue, clearSelection]);

  // Callback estável para desselecionar
  const handleDeselectAll = React.useCallback((callback: () => void) => {
    setClearSelection(() => callback);
  }, []);

  return (
    <div className="min-h-screen bg-[#555555] flex items-center justify-center p-4">
      <Modal>
        <div className="w-[309px] h-auto md:w-[680px] md:h-[495px]">
          <Header />
          <ProgressBar completed={completedCount} total={tasks.length} />
          <FilterBar
            currentFilter={filter}
            onFilterChange={setFilter}
            searchValue={searchValue}
            onSearchChange={setSearchValue}
          />
          <div className="w-[309px] h-auto md:w-[680px] md:h-[280px]">
            <TaskForm onSubmit={addTask} />
            <div className="mt-6">
              {isLoading ? (
                <TaskListSkeleton />
              ) : (
                <TaskList
                  tasks={filteredTasks}
                  onToggle={toggleTask}
                  onUpdate={(id, title) => updateTask(id, { title })}
                  onDelete={deleteTask}
                  onClearFilter={() => setFilter('all')}
                  currentFilter={filter}
                  searchValue={searchValue}
                  onClearSearch={() => setSearchValue('')}
                  onDeselectAll={handleDeselectAll}
                />
              )}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <TaskProvider>
        <TodoApp />
      </TaskProvider>
    </ErrorBoundary>
  );
}

export default App;

