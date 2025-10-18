
import { ThemeKey } from "./constants";

export interface Theme {
  name: string;
  bg: string;
  text: string;
  calculatorBg: string;
  displayBg: string;
  displayText: string;
  buttonBg: string;
  buttonText: string;
  buttonHoverBg: string;
  operatorButtonBg: string;
  operatorButtonText: string;
  operatorButtonHoverBg: string;
  buttonShadow: string;
  micListeningBg: string;
}

export interface Themes {
  sunny: Theme;
  ocean: Theme;
  cosmic: Theme;
  kawaii: Theme;
}

export interface CalculatorState {
  currentOperand: string;
  previousOperand: string | null;
  operation: string | null;
  displayValue: string;
}

export enum VoiceState {
  IDLE = 'IDLE',
  LISTENING = 'LISTENING',
  PROCESSING = 'PROCESSING',
  ERROR = 'ERROR',
}
