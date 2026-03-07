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

  const completedCount = tasks.filter(task => task.completed).length;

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

