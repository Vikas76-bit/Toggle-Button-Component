import { useState } from 'react';
import './ToggleButton.css';

/**
 * ToggleButton Component
 * 
 * A beautiful, interactive toggle button that switches between ON and OFF states
 * with smooth animations and vibrant colors.
 * 
 * @param {Object} props - Component props
 * @param {string} props.label - Optional custom label to display beside the toggle
 * @param {boolean} props.defaultState - Optional default state (true for ON, false for OFF)
 * @param {function} props.onChange - Optional callback function when state changes
 */
const ToggleButton = ({ label = '', defaultState = false, onChange }) => {
  const [isOn, setIsOn] = useState(defaultState);

  const handleToggle = () => {
    const newState = !isOn;
    setIsOn(newState);
    
    // Call onChange callback if provided
    if (onChange) {
      onChange(newState);
    }
  };

  return (
    <div className="toggle-container">
      {label && <span className="toggle-label">{label}</span>}
      
      <button
        className={`toggle-button ${isOn ? 'toggle-on' : 'toggle-off'}`}
        onClick={handleToggle}
        aria-label={`Toggle switch, currently ${isOn ? 'ON' : 'OFF'}`}
        aria-pressed={isOn}
      >
        <div className="toggle-track">
          <div className="toggle-thumb">
            <span className="toggle-icon">
              {isOn ? '✓' : '×'}
            </span>
          </div>
        </div>
        
        <span className="toggle-text">
          {isOn ? 'ON' : 'OFF'}
        </span>
      </button>
    </div>
  );
};

export default ToggleButton;
