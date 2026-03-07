import { createPortal } from 'react-dom';

interface TaskTooltipProps {
  position: { top: number; left: number };
}

/**
 * TaskTooltip component - Renders a tooltip using portal for proper positioning
 * Displays "Edit task" hint when task is selected
 * @param position - Top and left coordinates for tooltip
 */
export const TaskTooltip: React.FC<TaskTooltipProps> = ({ position }) => {
  return createPortal(
    <div
      className="fixed z-[9999]"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      <div className="relative w-[86px] h-[50px] bg-gray-medium rounded-[4px] flex items-center justify-center">
        <span className="text-[14px] leading-[19px] font-normal text-white">
          Edit task
        </span>
        {/* Triangle pointer */}
        <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[7px] border-b-gray-medium"></div>
      </div>
    </div>,
    document.body
  );
};
