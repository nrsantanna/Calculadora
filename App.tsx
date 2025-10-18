
import React, { useState, useCallback } from 'react';
import { Theme } from './types';
import { THEMES, ThemeKey } from './constants';
import { useCalculator } from './hooks/useCalculator';
import CalculatorDisplay from './components/CalculatorDisplay';
import Button from './components/Button';
import ThemeSwitcher from './components/ThemeSwitcher';
import HelpModal from './components/HelpModal';
import VoiceControl from './components/VoiceControl';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(THEMES.sunny);
  const [isHelpVisible, setHelpVisible] = useState(false);

  const { state, handleNumber, handleOperator, handleClear, handleEquals, handleVoiceInput } = useCalculator();

  const handleThemeChange = useCallback((themeKey: ThemeKey) => {
    setTheme(THEMES[themeKey]);
  }, []);

  const buttonClass = `
    ${theme.buttonBg} ${theme.buttonText} ${theme.buttonShadow}
    hover:${theme.buttonHoverBg} active:transform active:translate-y-px active:shadow-none
    transition-all duration-150 rounded-2xl text-4xl font-bold
  `;
  
  const operatorButtonClass = `
    ${theme.operatorButtonBg} ${theme.operatorButtonText} ${theme.buttonShadow}
    hover:${theme.operatorButtonHoverBg} active:transform active:translate-y-px active:shadow-none
    transition-all duration-150 rounded-2xl text-4xl font-bold
  `;

  return (
    <main style={{ backgroundColor: theme.bg, color: theme.text }} className="min-h-screen flex flex-col items-center justify-center p-4 font-sans transition-colors duration-300">
      <div className={`${theme.calculatorBg} p-6 rounded-3xl shadow-2xl w-full max-w-md mx-auto relative`}>
        <div className="absolute top-4 right-4 flex items-center space-x-2">
          <ThemeSwitcher onThemeChange={handleThemeChange} currentThemeKey={Object.keys(THEMES).find(key => THEMES[key as ThemeKey].name === theme.name) as ThemeKey || 'sunny'}/>
          <button onClick={() => setHelpVisible(true)} className={`${theme.buttonBg} ${theme.buttonText} p-2 rounded-full shadow-md hover:opacity-80 transition-opacity`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </button>
        </div>
        
        <CalculatorDisplay value={state.displayValue} theme={theme} />

        <div className="grid grid-cols-4 gap-4 mt-6">
          <Button onClick={handleClear} className={operatorButtonClass}>AC</Button>
          <VoiceControl onResult={handleVoiceInput} theme={theme} />
          <Button onClick={() => handleOperator('/')} className={operatorButtonClass}>÷</Button>
          <Button onClick={() => handleOperator('*')} className={operatorButtonClass}>×</Button>

          <Button onClick={() => handleNumber('7')} className={buttonClass}>7</Button>
          <Button onClick={() => handleNumber('8')} className={buttonClass}>8</Button>
          <Button onClick={() => handleNumber('9')} className={buttonClass}>9</Button>
          <Button onClick={() => handleOperator('-')} className={operatorButtonClass}>-</Button>

          <Button onClick={() => handleNumber('4')} className={buttonClass}>4</Button>
          <Button onClick={() => handleNumber('5')} className={buttonClass}>5</Button>
          <Button onClick={() => handleNumber('6')} className={buttonClass}>6</Button>
          <Button onClick={() => handleOperator('+')} className={operatorButtonClass}>+</Button>

          <Button onClick={() => handleNumber('1')} className={buttonClass}>1</Button>
          <Button onClick={() => handleNumber('2')} className={buttonClass}>2</Button>
          <Button onClick={() => handleNumber('3')} className={buttonClass}>3</Button>
          <Button onClick={handleEquals} className={`${operatorButtonClass} row-span-2`}>=</Button>
          
          <Button onClick={() => handleNumber('0')} className={`${buttonClass} col-span-2`}>0</Button>
          <Button onClick={() => handleNumber('.')} className={buttonClass}>.</Button>
        </div>
      </div>
      <footer className="text-center mt-6" style={{ color: theme.text }}>
        <p>A Fun & Friendly Calculator for Kids</p>
      </footer>
      <HelpModal isVisible={isHelpVisible} onClose={() => setHelpVisible(false)} theme={theme} />
    </main>
  );
};

export default App;
