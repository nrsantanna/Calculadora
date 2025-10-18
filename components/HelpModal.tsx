
import React from 'react';
import { Theme } from '../types';

interface HelpModalProps {
  isVisible: boolean;
  onClose: () => void;
  theme: Theme;
}

const HelpModal: React.FC<HelpModalProps> = ({ isVisible, onClose, theme }) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className={`${theme.calculatorBg} p-8 rounded-2xl shadow-xl max-w-sm w-full mx-4 relative`} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-2xl hover:opacity-70">&times;</button>
        <h2 className="text-3xl font-bold mb-6 text-center">How to Use</h2>
        <ul className="space-y-4">
          <li className="flex items-center">
            <span className="text-3xl mr-4">🔢</span>
            <span>Use the number buttons to enter your calculation.</span>
          </li>
          <li className="flex items-center">
            <span className="text-3xl mr-4">🎤</span>
            <span>Tap the microphone and ask a math question like "What is 10 plus 5?".</span>
          </li>
          <li className="flex items-center">
            <span className="text-3xl mr-4">🎨</span>
            <span>Change the look and feel with the theme switcher at the top.</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default HelpModal;
