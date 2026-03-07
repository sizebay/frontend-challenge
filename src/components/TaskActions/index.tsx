import React from 'react';

interface TaskActionsProps {
  taskTitle: string;
  isCompleted: boolean;
  onDelete: () => void;
  onToggle: () => void;
}

/**
 * TaskActions component - Delete and complete/incomplete action buttons
 * @param taskTitle - Task title for aria labels
 * @param isCompleted - Whether task is completed
 * @param onDelete - Delete button click handler
 * @param onToggle - Complete/incomplete button click handler
 */
export const TaskActions: React.FC<TaskActionsProps> = ({
  taskTitle,
  isCompleted,
  onDelete,
  onToggle,
}) => {
  return (
    <div className="flex absolute right-0 top-0 h-full">
      {/* Delete button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="w-[44px] h-full bg-danger flex items-center justify-center cursor-pointer transition-colors"
        aria-label={`Delete task: ${taskTitle}`}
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

      {/* Complete/Incomplete button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        className="w-[44px] h-full bg-success flex items-center justify-center cursor-pointer transition-colors rounded-r-[4px]"
        aria-label={
          isCompleted
            ? `Mark task as incomplete: ${taskTitle}`
            : `Mark task as complete: ${taskTitle}`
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
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </button>
    </div>
  );
};
