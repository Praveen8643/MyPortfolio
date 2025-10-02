# Resume Module

A comprehensive, modular solution for viewing resumes with advanced features and modern UX patterns.

## Features

### 🎨 **Advanced UI/UX**
- Glass morphism design matching portfolio aesthetic
- Smooth animations with Framer Motion
- Magnetic hover effects
- Responsive design for all devices
- Keyboard navigation support (ESC to close)

### 📄 **PDF Viewing**
- Embedded PDF viewer with fallback support
- Loading states and error handling
- Retry functionality
- Download option within modal
- Browser compatibility checks

### 🔧 **Developer Experience**
- TypeScript support with comprehensive types
- Context-based state management
- Custom hooks for reusable logic
- Modular component architecture
- Easy to extend and customize

## Components

### ResumeModal
Main modal component with glass morphism design and advanced controls.

```tsx
<ResumeModal
  isOpen={isModalOpen}
  onClose={closeModal}
  config={config}
  showDownloadButton={true}
/>
```

### ResumeViewer
PDF viewer component with error handling and loading states.

```tsx
<ResumeViewer
  config={config}
  onError={(error) => console.error(error)}
  onLoad={() => console.log('Loaded')}
/>
```

### ResumeButton
Reusable button component with multiple variants.

```tsx
<ResumeButton
  variant="primary" // 'primary' | 'secondary' | 'ghost'
  size="lg"        // 'sm' | 'md' | 'lg'
  onOpenModal={() => openModal()}
>
  View Resume
</ResumeButton>
```

## Usage

### 1. Setup Provider
```tsx
import { ResumeProvider } from './components/resume';

function App() {
  return (
    <ResumeProvider>
      <YourApp />
    </ResumeProvider>
  );
}
```

### 2. Use in Components
```tsx
import { useResume, ResumeButton } from './components/resume';

function MyComponent() {
  const { openModal } = useResume();
  
  return (
    <ResumeButton onOpenModal={() => openModal()}>
      View Resume
    </ResumeButton>
  );
}
```

### 3. Custom Configuration
```tsx
const { openModal } = useResume();

const customConfig = {
  url: '/custom-resume.pdf',
  filename: 'Custom_Resume.pdf',
  title: 'My Custom Resume',
  description: 'Custom resume description'
};

openModal(customConfig);
```

## Advanced Features

### Keyboard Navigation
- ESC key closes modal
- Tab navigation within modal
- Focus management

### Error Handling
- PDF load failures
- Browser compatibility
- Network errors
- Retry mechanisms

### Accessibility
- ARIA labels
- Screen reader support
- Keyboard navigation
- Focus management

### Performance
- Lazy loading
- Memory management
- Optimized animations
- Efficient re-renders

## Customization

### Styling
All components use Tailwind CSS classes and can be customized via className props.

### Animations
Built with Framer Motion for smooth, performant animations.

### State Management
Uses React Context with useReducer for predictable state updates.

## Browser Support
- Chrome/Edge (full support)
- Firefox (full support)
- Safari (full support)
- Mobile browsers (responsive design)

## Dependencies
- React 18+
- Framer Motion
- Lucide React
- Tailwind CSS
- TypeScript
