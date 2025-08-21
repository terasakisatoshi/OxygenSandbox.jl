import React from 'react';
import './FunctionSelector.css';

export type FunctionType = 'sin' | 'cos';

interface FunctionSelectorProps {
  selectedFunction: FunctionType;
  onFunctionChange: (func: FunctionType) => void;
  disabled?: boolean;
}

const FunctionSelector: React.FC<FunctionSelectorProps> = ({
  selectedFunction,
  onFunctionChange,
  disabled = false
}) => {
  const functions: { value: FunctionType; label: string; description: string }[] = [
    {
      value: 'sin',
      label: 'sin(x)',
      description: 'Sine function - oscillates between -1 and 1'
    },
    {
      value: 'cos',
      label: 'cos(x)',
      description: 'Cosine function - oscillates between -1 and 1'
    }
  ];

  return (
    <div className="function-selector">
      <h3 className="selector-title">Select Function</h3>
      <div className="selector-options">
        {functions.map(({ value, label, description }) => (
          <label
            key={value}
            className={`selector-option ${selectedFunction === value ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
          >
            <input
              type="radio"
              name="function"
              value={value}
              checked={selectedFunction === value}
              onChange={() => onFunctionChange(value)}
              disabled={disabled}
            />
            <div className="option-content">
              <div className="option-label">{label}</div>
              <div className="option-description">{description}</div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default FunctionSelector;
