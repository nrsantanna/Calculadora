
import { useReducer } from 'react';
import { CalculatorState } from '../types';

type Action =
  | { type: 'ADD_DIGIT'; payload: string }
  | { type: 'CHOOSE_OPERATION'; payload: string }
  | { type: 'CLEAR' }
  | { type: 'EVALUATE' }
  | { type: 'VOICE_INPUT'; payload: { expression: string; result: string } };

const initialState: CalculatorState = {
  currentOperand: '0',
  previousOperand: null,
  operation: null,
  displayValue: '0',
};

function reducer(state: CalculatorState, action: Action): CalculatorState {
  switch (action.type) {
    case 'ADD_DIGIT':
      if (state.currentOperand === '0' && action.payload === '0') return state;
      if (action.payload === '.' && state.currentOperand.includes('.')) return state;
      
      const newCurrentOperand = (state.currentOperand === '0' && action.payload !== '.') 
        ? action.payload 
        : state.currentOperand + action.payload;

      return {
        ...state,
        currentOperand: newCurrentOperand,
        displayValue: newCurrentOperand,
      };

    case 'CHOOSE_OPERATION':
      if (state.currentOperand === '0' && state.previousOperand === null) return state;
      if (state.previousOperand === null) {
        return {
          ...state,
          operation: action.payload,
          previousOperand: state.currentOperand,
          currentOperand: '0',
          displayValue: state.currentOperand + ' ' + action.payload,
        };
      }
      // If there's an existing operation, calculate it first
      const result = evaluate(state);
      return {
        operation: action.payload,
        previousOperand: result,
        currentOperand: '0',
        displayValue: result + ' ' + action.payload,
      };

    case 'CLEAR':
      return initialState;

    case 'EVALUATE':
      if (state.operation === null || state.previousOperand === null || state.currentOperand === '0') {
        return state;
      }
      const finalResult = evaluate(state);
      return {
        ...initialState,
        currentOperand: finalResult,
        displayValue: finalResult,
      };

    case 'VOICE_INPUT':
        return {
            ...initialState,
            currentOperand: action.payload.result,
            displayValue: action.payload.result,
        };

    default:
      return state;
  }
}

function evaluate({ currentOperand, previousOperand, operation }: CalculatorState): string {
  const prev = parseFloat(previousOperand!);
  const current = parseFloat(currentOperand);
  if (isNaN(prev) || isNaN(current)) return '';

  let computation: number = 0;
  switch (operation) {
    case '+':
      computation = prev + current;
      break;
    case '-':
      computation = prev - current;
      break;
    case '*':
      computation = prev * current;
      break;
    case '/':
      computation = prev / current;
      break;
  }
  return computation.toString();
}

export function useCalculator() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleNumber = (number: string) => {
    dispatch({ type: 'ADD_DIGIT', payload: number });
  };

  const handleOperator = (operator: string) => {
    dispatch({ type: 'CHOOSE_OPERATION', payload: operator });
  };

  const handleClear = () => {
    dispatch({ type: 'CLEAR' });
  };

  const handleEquals = () => {
    dispatch({ type: 'EVALUATE' });
  };
    
  const handleVoiceInput = (expression: string, result: string) => {
    dispatch({ type: 'VOICE_INPUT', payload: { expression, result } });
  };

  return { state, handleNumber, handleOperator, handleClear, handleEquals, handleVoiceInput };
}
