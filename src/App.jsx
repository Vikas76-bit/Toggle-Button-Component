import { useState } from 'react';
import ToggleButton from './ToggleButton';
import './App.css';

function App() {
  const [toggleStates, setToggleStates] = useState({
    basic: false,
    notifications: true,
    darkMode: false,
    autoSave: true
  });

  const handleToggleChange = (key, newState) => {
    setToggleStates(prev => ({
      ...prev,
      [key]: newState
    }));
    console.log(`${key} toggled to:`, newState ? 'ON' : 'OFF');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Toggle Button Component</h1>
        <p className="app-subtitle">Beautiful, Interactive, and Accessible</p>
      </header>

      <section className="demo-section">
        <h2 className="section-title">Component Demonstrations</h2>

        <div className="demo-grid">
          {/* Basic Toggle */}
          <div className="demo-card">
            <h3 className="demo-card-title">Basic Toggle</h3>
            <p className="demo-card-description">
              Simple toggle without any label. Click to switch between ON and OFF states.
            </p>
            <div className="demo-card-content">
              <ToggleButton
                defaultState={toggleStates.basic}
                onChange={(state) => handleToggleChange('basic', state)}
              />
            </div>
          </div>

          {/* Toggle with Label */}
          <div className="demo-card">
            <h3 className="demo-card-title">With Custom Label</h3>
            <p className="demo-card-description">
              Toggle with a custom label prop. Perfect for settings and preferences.
            </p>
            <div className="demo-card-content">
              <ToggleButton
                label="Notifications"
                defaultState={toggleStates.notifications}
                onChange={(state) => handleToggleChange('notifications', state)}
              />
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <div className="demo-card">
            <h3 className="demo-card-title">Dark Mode</h3>
            <p className="demo-card-description">
              Classic dark mode toggle example with custom label.
            </p>
            <div className="demo-card-content">
              <ToggleButton
                label="Dark Mode"
                defaultState={toggleStates.darkMode}
                onChange={(state) => handleToggleChange('darkMode', state)}
              />
            </div>
          </div>

          {/* Auto Save Toggle */}
          <div className="demo-card">
            <h3 className="demo-card-title">Auto Save</h3>
            <p className="demo-card-description">
              Toggle starting in ON state. Demonstrates default state customization.
            </p>
            <div className="demo-card-content">
              <ToggleButton
                label="Auto Save"
                defaultState={toggleStates.autoSave}
                onChange={(state) => handleToggleChange('autoSave', state)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3 className="feature-title">Beautiful Design</h3>
            <p className="feature-description">
              Modern aesthetics with smooth gradients and glowing effects
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3 className="feature-title">Smooth Animations</h3>
            <p className="feature-description">
              Buttery smooth transitions and micro-interactions
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">♿</div>
            <h3 className="feature-title">Accessible</h3>
            <p className="feature-description">
              ARIA labels and keyboard navigation support
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3 className="feature-title">Responsive</h3>
            <p className="feature-description">
              Works perfectly on all screen sizes
            </p>
          </div>
        </div>
      </section>

      <section className="code-section">
        <h2 className="section-title">Usage Example</h2>
        <div className="code-block">
          <pre>
            <code>{`import ToggleButton from './ToggleButton';

function MyComponent() {
  const handleChange = (isOn) => {
    console.log('Toggle is now:', isOn ? 'ON' : 'OFF');
  };

  return (
    <ToggleButton 
      label="Notifications"
      defaultState={true}
      onChange={handleChange}
    />
  );
}`}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}

export default App;
