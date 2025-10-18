
import React from 'react';

interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ onClick, children, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center h-20 focus:outline-none ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
