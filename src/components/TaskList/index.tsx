import React, { useState, useRef, useEffect } from 'react';
import type { Task } from '../../types';
import  { TaskItem } from '../TaskItem';
import type { TaskFilter } from '../../types/task';

/**
 * Props for TaskList component
 * @property {Task[]} tasks - Array of tasks to display
 * @property {(id: string) => void} onToggle - Callback to toggle task completion
 * @property {(id: string, title: string) => void} onUpdate - Callback to update task title
 * @property {(id: string) => void} onDelete - Callback to delete task
 * @property {() => void} [onClearFilter] - Optional callback to clear active filter
 * @property {TaskFilter} [currentFilter] - Optional current filter state
 * @property {string} [searchValue] - Optional current search value
 * @property {() => void} [onClearSearch] - Optional callback to clear search
 */
interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
  onClearFilter?: () => void;
  currentFilter?: TaskFilter;
  searchValue?: string;
  onClearSearch?: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({ 
  tasks, 
  onToggle, 
  onUpdate, 
  onDelete, 
  onClearFilter, 
  currentFilter,
  searchValue,
  onClearSearch
}) => {
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const prevFilterRef = useRef<TaskFilter | undefined>(currentFilter);
  const prevSearchRef = useRef<string | undefined>(searchValue);
  
  // Deselect when filter or search changes
  useEffect(() => {
    if (prevFilterRef.current !== currentFilter || prevSearchRef.current !== searchValue) {
      setSelectedTaskId(null);
      prevFilterRef.current = currentFilter;
      prevSearchRef.current = searchValue;
    }
  }, [currentFilter, searchValue]);
  
  // Mensagem para busca sem resultados
  if (tasks.length === 0 && searchValue && searchValue.trim()) {
    return (
      <div className="w-[309px] md:w-[680px] h-[19px] text-left">
        <span className="text-[14px] leading-[19px] font-normal text-[#848484]">
          Your search found no results.{' '}
          {onClearSearch && (
            <button
              onClick={onClearSearch}
              className="text-[#848484] underline hover:text-[#3d8a94] transition-colors"
            >
              Clean the search here
            </button>
          )}
          {' '}to see all items.
        </span>
      </div>
    );
  }
  
  // Mensagem para filtro "Done" sem resultados
  if (tasks.length === 0 && currentFilter === 'completed') {
    return (
      <div className="w-[309px] md:w-[680px] h-[19px] text-left">
        <span className="text-[14px] leading-[19px] font-normal text-[#848484]">
          There are no items marked as done.{' '}
          {onClearFilter && (
            <button
              onClick={onClearFilter}
              className="text-[#848484] underline hover:text-[#3d8a94] transition-colors"
            >
              Clear the filter here
            </button>
          )}
          {' '}to see all items.
        </span>
      </div>
    );
  }

  if (tasks.length === 0) {
    return <div className="w-[309px] md:w-[680px] h-[19px]"></div>;
  }

  const handleToggle = (id: string) => {
    onToggle(id);
    setSelectedTaskId(null); // Desseleciona após completar/incompletar
  };

  const handleDelete = (id: string) => {
    onDelete(id);
    setSelectedTaskId(null); // Desseleciona após deletar
  };

  return (
    <div 
      role="list" 
      aria-label={`Task list${tasks.length > 0 ? ` (${tasks.length} ${tasks.length === 1 ? 'item' : 'items'})` : ''}`}
      className="flex flex-col gap-2 overflow-x-hidden overflow-y-auto max-h-[272px] md:max-h-[208px] w-[309px] md:w-[680px] pr-1"
    >
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isSelected={selectedTaskId === task.id}
          onSelect={() => setSelectedTaskId(selectedTaskId === task.id ? null : task.id)}
          onToggle={handleToggle}
          onUpdate={onUpdate}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};