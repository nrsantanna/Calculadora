
import React from 'react';
import { THEMES, ThemeKey } from '../constants';

interface ThemeSwitcherProps {
  onThemeChange: (theme: ThemeKey) => void;
  currentThemeKey: ThemeKey;
}

const iconMap: Record<ThemeKey, string> = {
  sunny: '☀️',
  ocean: '🌊',
  cosmic: '🚀',
  kawaii: '💖',
};

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ onThemeChange, currentThemeKey }) => {
  const themeKeys = Object.keys(THEMES) as ThemeKey[];

  return (
    <div className="flex p-1 rounded-full bg-black/10">
      {themeKeys.map(key => (
        <button
          key={key}
          onClick={() => onThemeChange(key)}
          className={`w-8 h-8 rounded-full text-xl flex items-center justify-center transition-all duration-300 ${
            currentThemeKey === key ? 'bg-white shadow-md' : 'opacity-50'
          }`}
          aria-label={`Switch to ${THEMES[key].name} theme`}
        >
          {iconMap[key]}
        </button>
      ))}
    </div>
  );
};

export default ThemeSwitcher;
