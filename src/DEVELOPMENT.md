# Superbaji.club - Development Guide

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd my-app

# Install dependencies
npm install

# Copy environment variables
cp src/.env.example .env

# Start development server
npm start
```

---

## 📦 Available Scripts

### Development
```bash
# Start development server (http://localhost:3000)
npm start

# Start with custom port
PORT=3001 npm start
```

### Production
```bash
# Create production build
npm run build

# Test production build locally
npm install -g serve
serve -s build
```

### Testing
```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

### Code Quality
```bash
# Format code with Prettier
npm run format

# Lint code with ESLint
npm run lint

# Fix linting issues
npm run lint:fix
```

---

## 🏗️ Project Structure Best Practices

### Component Creation

```javascript
// ✅ Good - Functional component with hooks
import React, { useState, useEffect } from 'react';
import { useAuth } from '../Component/AuthContext';

const MyComponent = () => {
  const [state, setState] = useState(null);
  const { userDetails } = useAuth();

  useEffect(() => {
    // Component logic
  }, []);

  return (
    <div className="my-component">
      {/* Component JSX */}
    </div>
  );
};

export default MyComponent;
```

### Context Usage

```javascript
// ✅ Good - Using context
import { useModal } from '../Component/ModelContext';
import { useAuth } from '../Component/AuthContext';

const MyComponent = () => {
  const { openModal, closeModal } = useModal();
  const { isAuthenticated, userDetails } = useAuth();

  const handleClick = () => {
    if (!isAuthenticated) {
      openModal('LoginModel');
    }
  };

  return <button onClick={handleClick}>Action</button>;
};
```

### API Calls

```javascript
// ✅ Good - Using centralized API service
import { LoginUser } from '../Component/Axios-API-Service/AxiosAPIService';

const handleLogin = async (username, password) => {
  try {
    const result = await LoginUser(username, password);
    if (result.success) {
      // Handle success
    }
  } catch (error) {
    // Handle error
  }
};
```

---

## 🎨 Styling Guidelines

### Using Theme Colors

```css
/* ✅ Good - Using theme variables */
.button-primary {
  background: linear-gradient(135deg, #c8102e 0%, #a00d24 100%);
  color: #ffffff;
  border: 2px solid #d4af37;
}

.card {
  background: #183859;
  border: 1px solid #16213e;
}
```

### Responsive Design

```css
/* ✅ Good - Mobile-first approach */
.container {
  width: 100%;
  padding: 4vw;
}

@media (min-width: 768px) {
  .container {
    padding: 2vw;
  }
}

@media (min-width: 992px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
  }
}
```

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:5000/api/v1
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_ENV=development
```

### API Configuration

Update `src/config/environment.js`:

```javascript
const development = {
  API_URL: 'http://localhost:5000/api/v1',
  SOCKET_URL: 'http://localhost:5000',
  ENVIRONMENT: 'development',
  DEBUG: true,
};
```

---

## 🐛 Debugging

### React DevTools
1. Install React Developer Tools browser extension
2. Open browser DevTools
3. Navigate to "Components" or "Profiler" tab

### Console Logging

```javascript
// ✅ Good - Conditional logging
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', data);
}

// ✅ Good - Using helper
import { ENABLE_LOGGING } from '../Utils/Constants';

if (ENABLE_LOGGING) {
  console.log('API Response:', response);
}
```

### Network Debugging
1. Open browser DevTools
2. Navigate to "Network" tab
3. Filter by "XHR" or "Fetch"
4. Inspect API calls and responses

---

## 🧪 Testing

### Component Testing

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import MyComponent from './MyComponent';

test('renders component correctly', () => {
  render(<MyComponent />);
  const element = screen.getByText(/expected text/i);
  expect(element).toBeInTheDocument();
});

test('handles click event', () => {
  render(<MyComponent />);
  const button = screen.getByRole('button');
  fireEvent.click(button);
  // Assert expected behavior
});
```

### API Testing

```javascript
import { LoginUser } from '../Component/Axios-API-Service/AxiosAPIService';

jest.mock('../Component/Axios-API-Service/AxiosAPIService');

test('login API call', async () => {
  LoginUser.mockResolvedValue({ success: true, token: 'abc123' });
  
  const result = await LoginUser('username', 'password');
  
  expect(result.success).toBe(true);
  expect(result.token).toBe('abc123');
});
```

---

## 🔒 Security Best Practices

### Input Validation

```javascript
// ✅ Good - Validate user input
import { isValidEmail, isValidPhone } from '../Utils/Helper';

const validateForm = (email, phone) => {
  if (!isValidEmail(email)) {
    return 'Invalid email address';
  }
  if (!isValidPhone(phone)) {
    return 'Invalid phone number';
  }
  return null;
};
```

### Token Management

```javascript
// ✅ Good - Secure token storage
const saveToken = (token) => {
  localStorage.setItem('authToken', token);
};

const getToken = () => {
  return localStorage.getItem('authToken');
};

const clearToken = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userData');
};
```

### XSS Prevention

```javascript
// ✅ Good - Sanitize user input
import DOMPurify from 'dompurify';

const SafeHTML = ({ html }) => {
  const sanitized = DOMPurify.sanitize(html);
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />;
};
```

---

## 🚀 Performance Optimization

### Code Splitting

```javascript
// ✅ Good - Lazy loading
import React, { lazy, Suspense } from 'react';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

const App = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <HeavyComponent />
  </Suspense>
);
```

### Memoization

```javascript
// ✅ Good - Using React.memo
import React, { memo } from 'react';

const ExpensiveComponent = memo(({ data }) => {
  // Component logic
  return <div>{data}</div>;
});

// ✅ Good - Using useMemo
import { useMemo } from 'react';

const MyComponent = ({ items }) => {
  const sortedItems = useMemo(() => {
    return items.sort((a, b) => a.value - b.value);
  }, [items]);

  return <div>{sortedItems.map(item => ...)}</div>;
};
```

### Image Optimization

```javascript
// ✅ Good - Lazy loading images
<img 
  src={imageUrl} 
  loading="lazy" 
  alt="Description"
/>

// ✅ Good - Using WebP format
<picture>
  <source srcSet="image.webp" type="image/webp" />
  <img src="image.jpg" alt="Description" />
</picture>
```

---

## 📱 Mobile Development

### Responsive Testing

```bash
# Test on different screen sizes
# Chrome DevTools > Toggle Device Toolbar (Ctrl+Shift+M)

# Common breakpoints:
# Mobile: 375px, 414px
# Tablet: 768px, 1024px
# Desktop: 1280px, 1920px
```

### Touch Events

```javascript
// ✅ Good - Handle touch events
const handleTouch = (e) => {
  e.preventDefault();
  // Handle touch logic
};

<div 
  onTouchStart={handleTouch}
  onTouchMove={handleTouch}
  onTouchEnd={handleTouch}
>
  Touch me
</div>
```

---

## 🔄 State Management

### Context Best Practices

```javascript
// ✅ Good - Separate contexts by concern
// AuthContext - Authentication
// GameContext - Game state
// ModalContext - UI state
// PaymentContext - Payment operations

// ❌ Bad - One giant context for everything
```

### Local vs Global State

```javascript
// ✅ Good - Use local state for component-specific data
const [isOpen, setIsOpen] = useState(false);

// ✅ Good - Use context for shared data
const { userDetails } = useAuth();
```

---

## 🌐 Internationalization

### Adding Translations

```javascript
// ✅ Good - Using translation helper
import { useSystem } from '../Utils/System';

const MyComponent = () => {
  const { t } = useSystem();
  
  return <h1>{t('welcome_message')}</h1>;
};
```

---

## 📊 Analytics Integration

### Tracking Events

```javascript
// ✅ Good - Track user actions
const trackEvent = (category, action, label) => {
  if (window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
    });
  }
};

// Usage
trackEvent('User', 'Login', 'Success');
trackEvent('Game', 'Launch', gameName);
```

---

## 🔍 Common Issues & Solutions

### Issue: CORS Error
```javascript
// Solution: Configure proxy in package.json
"proxy": "http://localhost:5000"
```

### Issue: Module Not Found
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port Already in Use
```bash
# Solution: Kill process on port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

---

## 📝 Git Workflow

### Branch Naming
```bash
feature/add-payment-method
bugfix/fix-login-issue
hotfix/critical-security-patch
```

### Commit Messages
```bash
# ✅ Good
git commit -m "feat: Add Bkash payment integration"
git commit -m "fix: Resolve login modal closing issue"
git commit -m "style: Update button colors to match theme"

# ❌ Bad
git commit -m "updates"
git commit -m "fix bug"
```

---

## 🚢 Deployment

### Build for Production

```bash
# Create optimized build
npm run build

# Test build locally
serve -s build

# Deploy to hosting (example)
# Netlify, Vercel, AWS S3, etc.
```

### Environment-Specific Builds

```bash
# Development
REACT_APP_ENV=development npm run build

# Staging
REACT_APP_ENV=staging npm run build

# Production
REACT_APP_ENV=production npm run build
```

---

## 📚 Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [Socket.io Client](https://socket.io/docs/v4/client-api/)

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

## 📞 Support

For development support:
- Email: dev@superbaji.club
- Slack: #dev-support
- Documentation: /docs

---

**Happy Coding! 🎉**

*Last Updated: 2024*
