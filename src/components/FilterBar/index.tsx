import React from 'react';
import type { TaskFilter } from '../../types/task';

/**
 * Props for FilterBar component
 * @property {TaskFilter} currentFilter - Currently active filter ('all' | 'active' | 'completed')
 * @property {(filter: TaskFilter) => void} onFilterChange - Callback when filter changes
 * @property {string} searchValue - Current search input value
 * @property {(value: string) => void} onSearchChange - Callback when search input changes
 */
interface FilterBarProps {
  currentFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
}

/**
 * FilterBar component - Provides filter buttons (Done/Pending) and search input
 * Layout adapts: mobile (vertical: search top, buttons bottom) / desktop (horizontal: buttons left, search right)
 */
export const FilterBar: React.FC<FilterBarProps> = ({
  currentFilter,
  onFilterChange,
  searchValue,
  onSearchChange,
}) => {
  return (
    <div className="w-[311px] h-[91px] md:w-[680px] md:h-[40px] flex flex-col md:flex-row md:justify-between mb-6 gap-4 md:gap-0 md:items-center" role="toolbar" aria-label="Task filtering and search">
      {/* Search bar - primeiro no mobile, último no desktop */}
      <div className="w-[309px] h-[48px] md:w-[450px] md:h-[40px] relative order-1 md:order-2" role="search">
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="search items"
          aria-label="Search tasks"
          className="w-full h-full px-4 pr-12 bg-white border border-gray-light rounded-[4px]
                     text-[14px] leading-[19px] font-normal text-text-secondary placeholder:text-text-secondary
                     focus:outline-none focus:border-primary transition-colors"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
          <svg
            width="23"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
              fill="#848484"
            />
          </svg>
        </div>
      </div>

      {/* Filter buttons - segundo no mobile (canto direito), primeiro no desktop */}
      <div className="flex gap-2 order-2 md:order-1 justify-end md:justify-start" role="group" aria-label="Filter tasks by status">
        <button
          onClick={() => onFilterChange(currentFilter === 'completed' ? 'all' : 'completed')}
          aria-pressed={currentFilter === 'completed'}
          aria-label="Show completed tasks only"
          className={`w-[64px] h-[32px] md:h-[33px] rounded-[20px] md:rounded-[17px] text-[14px] leading-[19px] font-normal transition-colors flex items-center justify-center gap-2 cursor-pointer
            ${currentFilter === 'completed'
              ? 'text-primary bg-gray-lighter border border-primary'
              : 'bg-white text-text-secondary border border-gray-light hover:text-primary'
            }`}
        >
          {currentFilter === 'completed' && (
            <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M1 4.5L4.5 8L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          Done
        </button>
        <button
          onClick={() => onFilterChange(currentFilter === 'active' ? 'all' : 'active')}
          aria-pressed={currentFilter === 'active'}
          aria-label="Show pending tasks only"
          className={`w-[83px] h-[32px] md:h-[33px] rounded-[20px] md:rounded-[17px] text-[14px] leading-[19px] font-normal transition-colors flex items-center justify-center gap-2 cursor-pointer
            ${currentFilter === 'active'
              ? 'text-primary bg-gray-lighter border border-primary'
              : 'bg-white text-text-secondary border border-gray-light hover:text-primary'
            }`}
        >
          {currentFilter === 'active' && (
            <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M1 4.5L4.5 8L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
          Pending
        </button>
      </div>
    </div>
  );
};