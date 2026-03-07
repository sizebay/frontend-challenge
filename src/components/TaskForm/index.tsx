import React, { useState } from "react";
import clsx from "clsx";

/**
 * Props for TaskForm component
 * @property {(title: string) => void} onSubmit - Callback when form is submitted with task title
 */
interface TaskFormProps {
  onSubmit: (title: string) => void;
}

/**
 * TaskForm component - Input form for creating new tasks
 * Clears input after successful submission, validates non-empty titles
 */
export const TaskForm: React.FC<TaskFormProps> = ({ onSubmit }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSubmit(title.trim());
      setTitle("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative w-[309px] md:w-[680px]"
      role="form"
      aria-label="Add new task"
    >
      <div className="flex">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add new item…"
          aria-label="New task title"
          aria-required="true"
          className="flex-1 h-[48px] px-4 bg-gray-lighter border border-gray-light rounded-l-[4px] 
                     text-[14px] leading-[19px] font-normal text-text-primary placeholder:text-text-secondary placeholder:opacity-50
                     focus:outline-none focus:bg-gray-lighter focus:border-gray-light transition-colors"
        />
        <button
          type="submit"
          disabled={!title.trim()}
          className={clsx(
            "w-[44px] h-[48px] bg-primary rounded-r-[4px]",
            "flex items-center justify-center transition-opacity",
            "focus:outline-none disabled:cursor-not-allowed",
            title.trim() ? "opacity-100 cursor-pointer" : "opacity-50 cursor-not-allowed"
          )}
          aria-label="Add task"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={clsx("transition-opacity", title.trim() ? "opacity-100" : "opacity-50")}
          >
            <circle cx="12" cy="12" r="10" fill="white" />

            <path
              d="M12 7V17M7 12H17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </form>
  );
};
