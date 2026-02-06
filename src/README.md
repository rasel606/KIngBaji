# Superbaji.club - Source Code Structure

This is the main source directory for the Superbaji.club application, featuring a **Red & Gold** theme inspired by premium betting platforms.

## 📁 Folder Structure

```
src/
├── App.js                      # Main application component
├── App.css                     # Global styles with Superbaji theme
├── index.js                    # Application entry point
├── index.css                   # Base CSS styles
├── assets/                     # Static assets
│   └── images/                 # Image files
│       └── icon-set/           # Icon collections
├── Client/                     # Main client application
│   ├── index.js                # Client routes configuration
│   ├── ConnectionStatus.jsx    # Connection status component
│   ├── LaunchGamePopup.jsx     # Game launch popup
│   ├── Component/              # Reusable components
│   │   ├── AuthContext.js      # Authentication context
│   │   ├── GameContext.js      # Game state management
│   │   ├── ModelContext.jsx    # Modal management
│   │   ├── ChatContext.js      # Chat functionality
│   │   ├── ClientLeyout.jsx    # Main layout component
│   │   ├── HeaderGroup.jsx     # Header components
│   │   ├── ProtectedRoute.js   # Route protection
│   │   ├── socketService.js    # WebSocket service
│   │   ├── Client_style.css    # Component styles
│   │   ├── SideBar.css         # Sidebar styles
│   │   └── Axios-API-Service/  # API service layer
│   │       └── AxiosAPIService.js
│   ├── Pages/                  # Page components
│   │   ├── HomePage.jsx        # Home page
│   │   ├── LoginModel.jsx      # Login modal
│   │   ├── SingUpModal.jsx     # Signup modal
│   │   ├── DepositModel.jsx    # Deposit modal
│   │   ├── WidthrawModel.jsx   # Withdrawal modal
│   │   ├── ProfileModel.jsx    # Profile modal
│   │   ├── Promotions.jsx      # Promotions page
│   │   ├── GameProviderPagebycategory.jsx
│   │   └── [Other modals and pages]
│   ├── hooks/                  # Custom React hooks
│   │   ├── useGameSocket.js    # Game socket hook
│   │   └── useSocketConnection.js
│   └── PaymentContext/         # Payment state management
│       ├── PaymenyContext.js   # Deposit context
│       └── WidthrawPaymentContext.js
├── Utils/                      # Utility functions
│   ├── Router.jsx              # Application router
│   ├── System.jsx              # System context
│   ├── Helper.jsx              # Helper functions
│   └── Constants.js            # Application constants
├── Fonts/                      # Custom fonts
│   └── SolaimanLipi/          # Bengali font
└── config/                     # Configuration files
    └── environment.js          # Environment config
```

## 🎨 Theme Colors (Superbaji.club)

The application uses a premium **Red & Gold** color scheme:

- **Primary Red**: `#c8102e` - Main brand color
- **Dark Red**: `#a00d24` - Hover states
- **Gold**: `#d4af37` - Accent color
- **Dark Gold**: `#b8941f` - Secondary accent
- **Background**: `#1a1a2e` - Dark blue background
- **Background Light**: `#16213e` - Lighter sections
- **Background Dark**: `#0f1419` - Darker sections

## 🚀 Key Features

### 1. Authentication System
- Login/Signup modals
- JWT token-based authentication
- Protected routes
- Session management
- Password reset functionality

### 2. Payment Integration
- Multiple payment methods (Bkash, Nagad, Rocket, Upay)
- Deposit management
- Withdrawal system
- Transaction history
- Payment context for state management

### 3. Game Management
- Game categories (Slots, Live Casino, Sports, etc.)
- Game providers integration
- Launch game functionality
- Favorites system
- Game search and filtering

### 4. User Profile
- Profile management
- Personal information updates
- Email/Phone verification
- Birthday and name management
- VIP system

### 5. Promotions & Bonuses
- Welcome bonus
- Deposit bonuses
- Referral program
- Gift points system
- Turnover requirements

### 6. Real-time Features
- WebSocket integration
- Live chat support
- Real-time notifications
- Connection status monitoring
- Game session management

## 📦 Context Providers

### AuthContext
Manages user authentication state, login/logout, and user details.

```javascript
import { useAuth } from './Client/Component/AuthContext';
const { isAuthenticated, userDetails, loginUser, logoutUser } = useAuth();
```

### GameContext
Handles game-related state and operations.

```javascript
import { useGame } from './Client/Component/GameContext';
const { games, categories, launchGame } = useGame();
```

### ModalContext
Controls modal visibility across the application.

```javascript
import { useModal } from './Client/Component/ModelContext';
const { activeModal, openModal, closeModal } = useModal();
```

### PaymentContext
Manages deposit and withdrawal operations.

```javascript
import { usePayNow } from './Client/PaymentContext/PaymenyContext';
import { useWidthrowNow } from './Client/PaymentContext/WidthrawPaymentContext';
```

## 🛠️ Utility Functions

### Helper.jsx
Common utility functions:
- `formatCurrency()` - Format currency with symbols
- `formatDate()` - Date formatting
- `isValidEmail()` - Email validation
- `isValidPhone()` - Phone validation
- `copyToClipboard()` - Copy text to clipboard
- `debounce()` - Debounce function calls

### Constants.js
Application-wide constants:
- API endpoints
- Theme colors
- Payment methods
- Game categories
- Modal names
- Validation rules
- Error/Success messages

## 🔌 API Integration

### AxiosAPIService.js
Centralized API service for all backend communications:
- User authentication
- Game operations
- Payment processing
- Profile management
- Transaction history

## 🎮 Game Integration

### Supported Game Types
- Slots
- Live Casino
- Sports Betting
- Fishing Games
- Table Games
- Crash Games
- Lottery
- Arcade

### Game Providers
- Pragmatic Play
- Evolution Gaming
- NetEnt
- Microgaming
- JDB
- PG Soft
- JILI
- And more...

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first approach
- Tablet optimization
- Desktop layouts
- Touch-friendly interfaces
- Adaptive navigation

## 🔒 Security Features

- JWT token authentication
- Protected routes
- Secure API calls
- Input validation
- XSS protection
- CSRF protection

## 🌐 Internationalization

Supports multiple languages:
- English
- বাংলা (Bengali)
- हिन्दी (Hindi)

## 💳 Payment Methods

- Bkash
- Nagad
- Rocket
- Upay
- Bank Transfer

## 📊 State Management

- React Context API
- Local state management
- Session storage
- Local storage
- Real-time updates via WebSocket

## 🎯 Best Practices

1. **Component Structure**: Organized by feature and functionality
2. **Code Reusability**: Shared components and utilities
3. **Performance**: Lazy loading, code splitting
4. **Maintainability**: Clear folder structure, naming conventions
5. **Scalability**: Modular architecture, context-based state

## 🔧 Development Guidelines

1. Follow the existing folder structure
2. Use context providers for global state
3. Keep components small and focused
4. Use helper functions for common operations
5. Maintain consistent styling with theme colors
6. Add proper error handling
7. Write clean, documented code

## 📝 Notes

- All modals are managed through ModalContext
- Payment flows use dedicated contexts
- Game launches are handled via LaunchGamePopup
- Real-time features use WebSocket connections
- Theme follows Superbaji.club red & gold scheme

## 🚀 Getting Started

1. Install dependencies: `npm install`
2. Configure environment variables
3. Start development server: `npm start`
4. Build for production: `npm run build`

## 📞 Support

For issues or questions, refer to the main project documentation or contact the development team.

---

**Version**: 1.0.0  
**Theme**: Superbaji.club (Red & Gold)  
**Last Updated**: 2024
