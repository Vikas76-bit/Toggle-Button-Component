# Toggle Button Component

A beautiful, interactive React toggle button component with smooth animations, modern design aesthetics, and full accessibility support.

![Toggle Button Component](https://img.shields.io/badge/React-18.3-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Features

✨ **Beautiful Design** - Modern aesthetics with vibrant gradients and glowing effects  
⚡ **Smooth Animations** - Buttery smooth transitions and micro-interactions  
♿ **Accessible** - Full ARIA labels and keyboard navigation support  
📱 **Responsive** - Works perfectly on all screen sizes  
🎨 **Customizable** - Support for custom labels and callbacks  
🔄 **State Management** - Built-in state handling with optional callbacks

## 📋 Requirements Met

This component fulfills all the assignment requirements:

### Objective ✅
- ✅ Shows either "ON" or "OFF" text based on its state
- ✅ When the user clicks the button, the state toggles between ON and OFF
- ✅ Style the text green when ON, and red when OFF

### Bonus ✅
- ✅ Pass a prop `label` that adds custom text beside the toggle

## 🚀 Getting Started

### Installation

```bash
# Clone or download the project
cd "Toggle Button Component"

# Install dependencies
npm install

# Run development server
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

## 💻 Usage

### Basic Usage

```jsx
import ToggleButton from './ToggleButton';

function App() {
  return <ToggleButton />;
}
```

### With Custom Label

```jsx
import ToggleButton from './ToggleButton';

function App() {
  return <ToggleButton label="Notifications" />;
}
```

### With Default State

```jsx
import ToggleButton from './ToggleButton';

function App() {
  return (
    <ToggleButton 
      label="Dark Mode" 
      defaultState={true}  // Starts in ON state
    />
  );
}
```

### With onChange Callback

```jsx
import ToggleButton from './ToggleButton';

function App() {
  const handleToggleChange = (isOn) => {
    console.log('Toggle is now:', isOn ? 'ON' : 'OFF');
    // Perform any action based on the toggle state
  };

  return (
    <ToggleButton 
      label="Auto Save" 
      defaultState={true}
      onChange={handleToggleChange}
    />
  );
}
```

## 🎨 Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | `''` | Optional custom label to display beside the toggle |
| `defaultState` | `boolean` | `false` | Initial state of the toggle (true = ON, false = OFF) |
| `onChange` | `function` | `undefined` | Optional callback function called when state changes. Receives the new state as a boolean parameter |

## 🎭 Component Structure

```
src/
├── ToggleButton.jsx      # Main toggle button component
├── ToggleButton.css      # Component-specific styles
├── App.jsx               # Demo application
├── App.css               # App-specific styles
├── index.css             # Global styles and design system
└── main.jsx              # Application entry point
```

## 🎨 Design System

The component uses a comprehensive design system with:

- **Color Palette**: Modern dark theme with vibrant accent colors
- **Typography**: Inter font family with multiple weights
- **Spacing**: Consistent spacing scale using CSS custom properties
- **Animations**: Smooth fade-in, pulse, and transition effects
- **Shadows**: Multiple shadow levels including glow effects

### Color Scheme

- **ON State**: Green (`#00ff88`) with glowing effects
- **OFF State**: Red (`#ff4757`) with glowing effects
- **Background**: Dark gradient (`#0a0e27` to `#1e2442`)

## ♿ Accessibility

The component includes:

- ARIA labels for screen readers
- `aria-pressed` state for toggle buttons
- Keyboard navigation support
- Focus-visible styles for keyboard users
- Semantic HTML structure

## 📱 Responsive Design

The component is fully responsive and adapts to different screen sizes:

- Desktop: Full-size with all features
- Tablet: Optimized layout
- Mobile: Stacked layout with adjusted sizing

## 🌟 Demo Features

The demo application showcases:

1. **Basic Toggle** - Simple toggle without label
2. **With Custom Label** - Toggle with "Notifications" label
3. **Dark Mode** - Classic dark mode toggle example
4. **Auto Save** - Toggle starting in ON state

## 🛠️ Technologies Used

- **React 18.3** - UI library
- **Vite 7.2** - Build tool and dev server
- **CSS3** - Styling with custom properties
- **Google Fonts (Inter)** - Typography

## 📄 License

MIT License - feel free to use this component in your projects!

## 👨‍💻 Author

**Vikas Babu**

## 🙏 Acknowledgments

Created as part of the React Component Development assignment (Q: 2 - Toggle Button Component)

---

**Note**: This component demonstrates modern React best practices including:
- Functional components with hooks
- Proper state management
- Accessibility considerations
- Responsive design
- Clean code organization
- Comprehensive documentation
