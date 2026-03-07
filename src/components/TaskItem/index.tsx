import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import clsx from "clsx";
import type { Task } from "../../types";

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
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const itemRef = useRef<HTMLDivElement>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });

  // Sync editTitle with task.title when it changes externally
  useEffect(() => {
    setEditTitle(task.title);
  }, [task.title]);

  useEffect(() => {
    if (isSelected && !isEditing && itemRef.current) {
      const rect = itemRef.current.getBoundingClientRect();
      setTooltipPosition({
        top: rect.bottom - 14, // Posiciona tooltip sobrepondo a borda inferior do item
        left: rect.left + rect.width / 2 - 43, // Centralizado (86px/2 = 43px)
      });
    }
  }, [isSelected, isEditing]);

  const handleUpdate = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, editTitle.trim());
    } else {
      setEditTitle(task.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleUpdate();
    } else if (e.key === "Escape") {
      setEditTitle(task.title);
      setIsEditing(false);
    }
  };

  const handleClick = () => {
    if (!isEditing) {
      onSelect();
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isEditing) {
      setIsEditing(true);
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
          <div className="flex absolute right-0 top-0 h-full">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task.id);
              }}
              className="w-[44px] h-full bg-danger flex items-center justify-center cursor-pointer  transition-colors"
              aria-label={`Delete task: ${task.title}`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" fill="white" />

                <path
                  d="M9 12H15"
                  stroke="#E34F4F"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggle(task.id);
              }}
              className="w-[44px] h-full bg-success flex items-center justify-center cursor-pointer  transition-colors rounded-r-[4px]"
              aria-label={
                task.completed
                  ? `Mark task as incomplete: ${task.title}`
                  : `Mark task as complete: ${task.title}`
              }
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" fill="white" />

                <path
                  d="M8 12.5L11.2 15.5L16.5 9"
                  stroke="#5DE290"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  fill="none"
                />
              </svg>
            </button>
          </div>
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
            <div className="flex absolute right-0 top-0 h-full">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(task.id);
                }}
                className="w-[44px] h-full bg-danger flex items-center justify-center cursor-pointer  transition-colors"
                aria-label={`Delete task: ${task.title}`}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" fill="white" />

                  <path
                    d="M9 12H15"
                    stroke="#E34F4F"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggle(task.id);
                }}
                className="w-[44px] h-full bg-success flex items-center justify-center cursor-pointer  transition-colors rounded-r-[4px]"
                aria-label={
                  task.completed
                    ? `Mark task as incomplete: ${task.title}`
                    : `Mark task as complete: ${task.title}`
                }
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" fill="white" />

                  <path
                    d="M8 12.5L11.2 15.5L16.5 9"
                    stroke="#5DE290"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    fill="none"
                  />
                </svg>
              </button>
            </div>
          )}
        </>
      )}

      {isSelected &&
        !isEditing &&
        createPortal(
          <div
            className="fixed z-[9999]"
            style={{
              top: `${tooltipPosition.top}px`,
              left: `${tooltipPosition.left}px`,
            }}
          >
            <div className="relative w-[86px] h-[50px] bg-gray-medium rounded-[4px] flex items-center justify-center">
              <span className="text-[14px] leading-[19px] font-normal text-white">
                Edit task
              </span>
              {/* Pontinha do balão */}
              <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[7px] border-b-gray-medium"></div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};
