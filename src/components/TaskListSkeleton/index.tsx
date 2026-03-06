import React from 'react';

/**
 * TaskListSkeleton component - Loading placeholder while tasks are being loaded
 * Displays 3 skeleton items with pulsing animation
 */
export const TaskListSkeleton: React.FC = () => {
  return (
    <div 
      role="status" 
      aria-label="Loading tasks"
      className="flex flex-col gap-2 w-[309px] md:w-[680px]"
    >
      {[1, 2, 3].map((index) => (
        <div
          key={index}
          className="h-[48px] w-full bg-[#F4F4F4] border border-[#DBDBDB] animate-pulse"
        >
          <div className="flex items-center h-full px-4">
            <div className="flex-1 h-[16px] bg-[#E4E4E4] rounded-[2px]" style={{ width: `${60 + (index * 10)}%` }} />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading tasks...</span>
    </div>
  );
};
