import React, { useEffect, useState } from 'react';
import { COLORS, ANIMATION } from '../../constants';

/**
 * Confetti component - Celebration animation triggered at 100% completion.
 * 
 * Displays 50 animated confetti pieces with:
 * - Random colors from brand palette
 * - Random sizes (6-14px)
 * - Random positions across viewport width
 * - Random fall speeds and delays
 * - Three shapes: squares, circles, rectangles
 * 
 * Auto-hides after 3 seconds. Covers full viewport with overflow visible.
 * 
 * @param {boolean} show - Controls confetti visibility and animation trigger
 */
interface ConfettiProps {
  show: boolean;
}

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  rotation: number;
  size: number;
  shape: 'square' | 'circle' | 'rectangle';
}

const CONFETTI_COLORS = Object.values(COLORS.confetti);

export const Confetti: React.FC<ConfettiProps> = ({ show }) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (show) {
      const confettiPieces: ConfettiPiece[] = Array.from({ length: ANIMATION.confetti.pieceCount }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * ANIMATION.confetti.delayMax,
        duration: ANIMATION.confetti.pieceDurationMin + Math.random() * (ANIMATION.confetti.pieceDurationMax - ANIMATION.confetti.pieceDurationMin),
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * 360,
        size: 6 + Math.random() * 8,
        shape: ['square', 'circle', 'rectangle'][Math.floor(Math.random() * 3)] as 'square' | 'circle' | 'rectangle',
      }));
      setPieces(confettiPieces);
    } else {
      setPieces([]);
    }
  }, [show]);

  if (!show || pieces.length === 0) return null;

  return (
    <div className="absolute -top-[100px] left-0 w-[680px] h-[320px] overflow-visible pointer-events-none z-50">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-confetti-fall"
          style={{
            left: `${piece.left}%`,
            top: '0',
            width: piece.shape === 'rectangle' ? `${piece.size}px` : `${piece.size}px`,
            height: piece.shape === 'rectangle' ? `${piece.size * 1.5}px` : `${piece.size}px`,
            backgroundColor: piece.color,
            borderRadius: piece.shape === 'circle' ? '50%' : piece.shape === 'square' ? '2px' : '1px',
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            transform: `rotate(${piece.rotation}deg)`,
          }}
        />
      ))}
    </div>
  );
};
