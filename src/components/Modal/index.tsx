import React from 'react';

interface ModalProps {
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ children }) => {
  return (
    <div className="w-[341px] h-[780px] md:w-[800px] md:h-[650px] bg-white rounded-[4px] shadow-[0px_3px_6px_rgba(0,0,0,0.16)] px-4 py-6 md:px-10 md:py-8">
      {children}
    </div>
  );
};