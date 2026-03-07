import React from 'react';

export const Header: React.FC = () => {
  const now = new Date();
  const day = now.getDate().toString().padStart(2, '0');
  const month = now.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const year = now.getFullYear();
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="mb-8 flex items-center justify-between w-[309px] h-[79px] md:w-[680px]">
      <div className="flex items-center gap-2">
        <div className="text-[60px] font-medium text-[#848484] text-left leading-[79px]" style={{ fontWeight: 500 }}>
          {day}
        </div>
        <div className="flex flex-col justify-center gap-0">
            <div className="text-[24px] font-normal text-[#848484] text-left leading-[32px]" >
            {month}
            </div>
          <div className="text-[24px] font-light text-[#848484] text-left leading-[32px] -mt-2" style={{ fontWeight: 300 }}>
            {year}
          </div>
        </div>
      </div>
      <div className="text-[24px] font-normal text-[#848484] text-left leading-[32px] flex items-center h-full">
        {dayName}
      </div>
    </div>
  );
};