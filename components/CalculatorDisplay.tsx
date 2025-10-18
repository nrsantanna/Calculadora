
import React from 'react';
import { Theme } from '../types';

interface CalculatorDisplayProps {
  value: string;
  theme: Theme;
}

const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({ value, theme }) => {
  return (
    <div className={`${theme.displayBg} rounded-2xl p-4 text-right overflow-hidden`}>
      <p className={`${theme.displayText} font-mono text-6xl break-words`} style={{ minHeight: '4.5rem' }}>
        {value}
      </p>
    </div>
  );
};

export default CalculatorDisplay;
