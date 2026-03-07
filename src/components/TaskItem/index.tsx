import React, { useRef, useEffect, useState } from "react";
import clsx from "clsx";
import type { Task } from "../../types";
import { useTaskEdit } from "../../hooks/useTaskEdit";
import { TaskTooltip } from "../TaskTooltip";
import { TaskActions } from "../TaskActions";

/**
 * Props for TaskItem component
 * @property {Task} task - The task object to display
 * @property {boolean} isSelected - Whether this task is currently selected
 * @property {() => void} onSelect - Callback when task is selected
 * @property {(id: string) => void} onToggle - Callback to toggle task completion status
 * @property {(id: string, title: string) => void} onUpdate - Callback to update task title
 * @property {(id: string) => void} onDelete - Callback to delete task
 */
interface TaskItemProps {
  task: Task;
  isSelected: boolean;
  onSelect: () => void;
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}

/**
 * TaskItem component - Displays a single task with edit, delete, and complete actions
 * Supports double-click to edit, single-click to select, and shows tooltip on hover when selected
 */
export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  isSelected,
  onSelect,
  onToggle,
  onUpdate,
  onDelete,
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });

  const {
    isEditing,
    editTitle,
    setEditTitle,
    handleUpdate,
    handleKeyDown,
    startEditing,
  } = useTaskEdit(task.title, (newTitle: string) => onUpdate(task.id, newTitle));

  // Calculate tooltip position when selected
  useEffect(() => {
    if (isSelected && !isEditing && itemRef.current) {
      const rect = itemRef.current.getBoundingClientRect();
      setTooltipPosition({
        top: rect.bottom - 14,
        left: rect.left + rect.width / 2 - 43, // Center (86px/2 = 43px)
      });
    }
  }, [isSelected, isEditing]);

  const handleClick = () => {
    if (!isEditing) {
      onSelect();
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isEditing) {
      startEditing();
    }
  };

  return (
    <div
      ref={itemRef}
      role="listitem"
      aria-label={`Task: ${task.title}${task.completed ? " (completed)" : ""}`}
      className={clsx(
        "relative flex items-center h-[48px] w-[309px] md:w-[680px] flex-shrink-0 border border-gray-light rounded-r-[4px]",
        isSelected ? "bg-white" : "bg-gray-50"
      )}
      onClick={handleClick}
    >
      {isEditing ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleUpdate}
            onKeyDown={handleKeyDown}
            aria-label="Edit task title"
            className="flex-1 px-4 border border-primary text-[14px] leading-[19px] font-normal text-text-primary focus:outline-none h-full"
            autoFocus
          />
          <TaskActions
            taskTitle={task.title}
            isCompleted={task.completed}
            onDelete={() => onDelete(task.id)}
            onToggle={() => onToggle(task.id)}
          />
        </>
      ) : (
        <>
          <span
            className={clsx(
              "flex-1 px-4 text-[14px] leading-[19px] font-normal cursor-pointer text-text-secondary",
              task.completed && "line-through"
            )}
            onDoubleClick={handleDoubleClick}
            role="button"
            tabIndex={0}
            aria-label={`Double click to edit: ${task.title}`}
          >
            {task.title}
          </span>

          {isSelected && (
            <TaskActions
              taskTitle={task.title}
              isCompleted={task.completed}
              onDelete={() => onDelete(task.id)}
              onToggle={() => onToggle(task.id)}
            />
          )}
        </>
      )}

      {isSelected && !isEditing && (
        <TaskTooltip position={tooltipPosition} />
      )}
    </div>
  );
};
