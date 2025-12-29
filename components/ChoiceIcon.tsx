
import React from 'react';
import { Choice } from '../types';

interface Props {
  choice: Choice;
  className?: string;
}

export const ChoiceIcon: React.FC<Props> = ({ choice, className = "w-12 h-12" }) => {
  switch (choice) {
    case 'Rock':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M15,9A1,1 0 0,1 16,10A1,1 0 0,1 15,11A1,1 0 0,1 14,10A1,1 0 0,1 15,9M9,9A1,1 0 0,1 10,10A1,1 0 0,1 9,11A1,1 0 0,1 8,10A1,1 0 0,1 9,9M12,14C14.75,14 17.1,15.65 18.16,18H5.84C6.9,15.65 9.25,14 12,14Z" />
        </svg>
      );
    case 'Paper':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
        </svg>
      );
    case 'Scissors':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M19,3L13,9L15,11L21,5V3M10,12.5A2,2 0 1,0 8,14.5A2,2 0 0,0 10,12.5M19,21L13,15L15,13L21,19V21M10,11.5L4,17.5V19.5L10,13.5V11.5M10,6.5A2,2 0 1,0 8,8.5A2,2 0 0,0 10,6.5Z" />
        </svg>
      );
  }
};
