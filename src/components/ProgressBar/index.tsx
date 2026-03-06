import React, { useEffect, useState } from 'react';
import { Confetti } from '../ConfettiAnimation';
import { ANIMATION } from '../../constants';

/**
 * Props for ProgressBar component
 * @property {number} completed - Number of completed tasks (must be >= 0)
 * @property {number} total - Total number of tasks (must be >= 0)
 */
interface ProgressBarProps {
  completed: number;
  total: number;
}

/**
 * ProgressBar component - Displays task completion progress with confetti animation at 100%
 * Automatically triggers confetti when reaching 100% completion
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({ completed, total }) => {
  const percentage = total > 0 ? (completed / total) * 100 : 0;
  const [showConfetti, setShowConfetti] = useState(false);
  const [prevPercentage, setPrevPercentage] = useState(0);

  useEffect(() => {
    if (percentage === 100 && prevPercentage < 100) {
      setShowConfetti(true);
      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, ANIMATION.confetti.duration);
      return () => clearTimeout(timer);
    }
    setPrevPercentage(percentage);
  }, [percentage, prevPercentage]);

  return (
    <div className="mb-8 w-[309px] md:w-[680px] relative">
      <div className="flex justify-between items-center mb-3">
        <span className="text-[14px] leading-[16px] text-[#848484]" aria-hidden="true">
        </span>
        <span className="text-[14px] leading-[16px] text-[#848484]" aria-hidden="true">
        </span>
      </div>
      <div 
        role="progressbar"
        aria-label="Task completion progress"
        aria-valuenow={Math.round(percentage)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${completed} of ${total} tasks completed (${Math.round(percentage)}%)`}
        className="w-[309px] md:w-[680px] h-[24px] bg-[#E4E4E4] rounded-[4px] overflow-hidden"
      >
        <div
          className="h-full bg-[#5DE290] transition-all duration-300 ease-out rounded-[4px]"
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <Confetti show={showConfetti} />
    </div>
  );
};