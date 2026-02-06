# Superbaji.club - Complete Source Structure Documentation

## 📋 Overview

This document provides a comprehensive overview of the entire `src/` folder structure for the Superbaji.club application, featuring a premium **Red & Gold** theme.

---

## 🗂️ Complete Directory Tree

```
src/
│
├── 📄 App.js                          # Main application component
├── 📄 App.css                         # Global styles (Superbaji Red & Gold theme)
├── 📄 index.js                        # Application entry point
├── 📄 index.css                       # Base CSS reset and global styles
├── 📄 README.md                       # Source code documentation
├── 📄 STRUCTURE.md                    # This file - complete structure guide
├── 📄 reportWebVitals.js              # Performance monitoring
├── 📄 setupTests.js                   # Test configuration
│
├── 🖼️ Static Assets
│   ├── icon-arrow.svg                 # Arrow icon
│   ├── logo.svg                       # React logo
│   └── profile-major.svg              # Profile icon
│
├── 📁 assets/                         # Static assets directory
│   └── images/                        # Image files
│       └── icon-set/                  # Icon collections
│           ├── icon-cross-type08.svg
│           ├── icon-cross-type10.svg
│           ├── icon-eye-close-type03.svg
│           ├── icon-eye-open-type03.svg
│           ├── icon-refresh-type01.svg
│           ├── toolbar-icon-deposit.svg
│           └── toolbar-icon-promotion.svg
│
├── 📁 config/                         # Configuration files
│   ├── environment.js                 # Environment configuration (dev/staging/prod)
│   └── theme.js                       # Theme configuration (colors, typography, etc.)
│
├── 📁 services/                       # Service layer
│   └── api.config.js                  # API configuration and endpoints
│
├── 📁 Utils/                          # Utility functions and helpers
│   ├── Router.jsx                     # Application routing configuration
│   ├── System.jsx                     # System context provider
│   ├── Helper.jsx                     # Helper utility functions
│   └── Constants.js                   # Application-wide constants
│
├── 📁 Fonts/                          # Custom fonts
│   └── SolaimanLipi/                  # Bengali font family
│       ├── solaimanlipi_20-04-07.eot
│       ├── solaimanlipi_20-04-07.ttf
│       ├── solaimanlipi_20-04-07.woff
│       └── SolaimanLipi_29-05-06.svg
│
└── 📁 Client/                         # Main client application
    ├── index.js                       # Client routes configuration
    ├── ConnectionStatus.jsx           # Connection status indicator
    ├── LaunchGamePopup.jsx            # Game launch popup component
    │
    ├── 📁 Component/                  # Reusable components
    │   ├── AuthContext.js             # Authentication context & state
    │   ├── GameContext.js             # Game state management
    │   ├── ModelContext.jsx           # Modal management context
    │   ├── ChatContext.js             # Chat functionality context
    │   ├── ClientLeyout.jsx           # Main layout wrapper
    │   ├── HeaderGroup.jsx            # Header components group
    │   ├── ProtectedRoute.js          # Route protection HOC
    │   ├── socketService.js           # WebSocket service
    │   ├── CurrencyLanguageSelector.jsx  # Currency/Language selector
    │   ├── ErrorNotifyPopUps.jsx      # Error notification popup
    │   ├── McdTopAlart.jsx            # Top alert component
    │   ├── MessagepopUp.jsx           # Message popup component
    │   ├── NotificationMiniPopUp.jsx  # Mini notification popup
    │   ├── NotificationPopup.jsx      # Full notification popup
    │   ├── PromossionsModel.jsx       # Promotions modal
    │   ├── PromotionDetailsPopUp.jsx  # Promotion details popup
    │   ├── TurnOverPopUp.jsx          # Turnover requirement popup
    │   ├── Client_style.css           # Component-specific styles
    │   ├── SideBar.css                # Sidebar styles
    │   │
    │   ├── 📁 assetss/                # Component assets
    │   │   ├── download.png
    │   │   ├── eye-open.png
    │   │   ├── icon-arrow.svg
    │   │   ├── icon-cross-type10.svg
    │   │   ├── icon-eye-open-type03.svg
    │   │   └── provider-jdb.png
    │   │
    │   └── 📁 Axios-API-Service/      # API service layer
    │       └── AxiosAPIService.js     # Centralized API calls
    │
    ├── 📁 Pages/                      # Page components
    │   ├── HomePage.jsx               # Main home page
    │   ├── blank.jsx                  # Blank page template
    │   ├── NewGamePage.jsx            # New games page
    │   ├── GameProviderPagebycategory.jsx  # Games by category
    │   │
    │   ├── 🔐 Authentication Pages
    │   ├── LoginModel.jsx             # Login modal
    │   ├── SingUpModal.jsx            # Signup modal
    │   ├── ForgetPasswordModal.jsx    # Forgot password modal
    │   ├── ResetPasswordPopup.jsx     # Reset password popup
    │   ├── VerifyOptPage.jsx          # OTP verification (phone)
    │   ├── VerifyOptPageemail.jsx     # OTP verification (email)
    │   ├── SendEmailOtp.jsx           # Send email OTP
    │   │
    │   ├── 💰 Payment Pages
    │   ├── DepositModel.jsx           # Deposit modal
    │   ├── WidthrawModel.jsx          # Withdrawal modal
    │   ├── BkashModal.jsx             # Bkash payment modal
    │   ├── NagadModal.jsx             # Nagad payment modal
    │   ├── RocketModal.jsx            # Rocket payment modal
    │   ├── UpayModal.jsx              # Upay payment modal
    │   │
    │   ├── 👤 Profile Pages
    │   ├── ProfileModel.jsx           # Profile modal
    │   ├── MyProfilemodal.jsx         # My profile details
    │   ├── AddNameModel.jsx           # Add/Edit name
    │   ├── AddBirthdayModal.jsx       # Add birthday
    │   ├── AddEmailModel.jsx          # Add/Edit email
    │   ├── AddMobileNumberModel.jsx   # Add/Edit mobile
    │   │
    │   ├── 📊 Records & History
    │   ├── BettingRecordModal.jsx     # Betting history
    │   ├── TransactionRecordModal.jsx # Transaction history
    │   ├── InboxModal.jsx             # Inbox/Messages
    │   │
    │   ├── 🎁 Bonuses & Promotions
    │   ├── Promotions.jsx             # Promotions page
    │   ├── RefferBonusModel.jsx       # Referral bonus modal
    │   ├── GiftPointsModel.jsx        # Gift points modal
    │   ├── TurnOverModal.jsx          # Turnover modal
    │   ├── TurnOverModal copy.jsx     # Turnover modal (backup)
    │   │
    │   ├── 🎮 Game Components
    │   ├── Carousel.jsx               # Image carousel
    │   ├── LoginBannerCarosul.jsx     # Login banner carousel
    │   ├── Sliderd.jsx                # Slider component
    │   ├── SingupSlider.js            # Signup slider
    │   ├── FeaturedGames.jsx          # Featured games section
    │   ├── Favourites.jsx             # Favorite games
    │   ├── Fands.jsx                  # F&Q or special section
    │   │
    │   ├── 🧭 Navigation & UI
    │   ├── SideNavPopUp.jsx           # Side navigation popup
    │   ├── SearchTab.jsx              # Search tab component
    │   ├── SortBar.jsx                # Sort bar component
    │   ├── Footer.jsx                 # Footer component
    │   ├── Marquee.jsx                # Marquee/Ticker component
    │   ├── DropdownWithScroll.jsx     # Scrollable dropdown
    │   │
    │   ├── 📜 Legal & Info
    │   ├── TermsAndConditions.jsx     # Terms and conditions
    │   ├── SuccesPopUp.jsx            # Success popup
    │   │
    │   ├── 🎨 Styles
    │   ├── myslide.css                # Slide styles
    │   ├── slider.css                 # Slider styles
    │   ├── LoginCarosul.css           # Login carousel styles
    │   ├── DropdownWithScroll.css     # Dropdown styles
    │   │
    │   └── 📁 tune/                   # Audio files
    │       └── airtel-kannada-full-2656.mp3
    │
    ├── 📁 hooks/                      # Custom React hooks
    │   ├── useGameSocket.js           # Game WebSocket hook
    │   └── useSocketConnection.js     # Socket connection hook
    │
    └── 📁 PaymentContext/             # Payment state management
        ├── PaymenyContext.js          # Deposit payment context
        └── WidthrawPaymentContext.js  # Withdrawal payment context
```

---

## 🎨 Theme Structure (Superbaji.club)

### Color Palette

```javascript
Primary Colors:
- Red: #c8102e (Main brand color)
- Dark Red: #a00d24 (Hover states)
- Gold: #d4af37 (Accent color)
- Dark Gold: #b8941f (Secondary accent)

Background Colors:
- Primary: #1a1a2e (Main background)
- Secondary: #16213e (Lighter sections)
- Tertiary: #0f1419 (Darker sections)
- Card: #183859 (Card backgrounds)

Text Colors:
- Primary: #ffffff (White)
- Secondary: #b1c7e0 (Light blue)
- Muted: #6f8199 (Muted blue)
- Highlight: #90b4ef (Highlighted text)
```

---

## 📦 Context Providers Hierarchy

```
<ModalProvider>
  <GameContextProvider>
    <AuthContextProvider>
      <WidthrawPaymentContext>
        <PaymenyContextProvider>
          <RouterProvider>
            {/* Application Routes */}
          </RouterProvider>
        </PaymenyContextProvider>
      </WidthrawPaymentContext>
    </AuthContextProvider>
  </GameContextProvider>
</ModalProvider>
```

---

## 🔌 API Service Structure

### AxiosAPIService.js Functions

```javascript
Authentication:
- CreateUser()
- LoginUser()
- verify()
- UserAllDetails()

Payments:
- GatWaySystem()
- GatWaySystemWidthrow()

Games:
- getGamesList()
- launchGame()
- getGameCategories()

User:
- updateProfile()
- changePassword()
- verifyEmail()
- verifyPhone()
```

---

## 🎯 Modal Management

All modals are managed through `ModelContext.jsx`:

```javascript
Available Modals:
- LoginModel
- SingUpModal
- DepositModel
- WidthrawModel
- ProfileModel
- MyProfileModel
- InboxModel
- Promotions
- TermsAndConditions
- BettingRecordModal
- TransactionRecordModal
- TurnOverModal
- GiftPointsModel
- RefferBonusModel
- Bkash, Nagad, Rocket, Upay
- ForgetPasswordModal
- ResetPasswordPopup
- AddEmailModel
- AddMobileNumberModel
- AddNameModel
- AddBirthdayModal
- VerifyOptPage
- VerifyOptPageEmail
- SendEmailOtp
- CurrencyLanguageSelector
- SideNavPopUp
- LaunchGamePopup
```

---

## 🛣️ Routing Structure

```javascript
Routes:
/ - HomePage
/sl - Sliderd (Slider demo)
/gamesProvidersPageWithCategory/:category_name/:providercode - Games by category
```

---

## 🔧 Utility Files

### Helper.jsx
- formatCurrency()
- formatDate()
- isValidEmail()
- isValidPhone()
- copyToClipboard()
- debounce()
- getTimeAgo()
- scrollToTop()

### Constants.js
- API_BASE_URL
- THEME_COLORS
- GAME_CATEGORIES
- PAYMENT_METHODS
- MODAL_NAMES
- VALIDATION_RULES
- ERROR_MESSAGES
- SUCCESS_MESSAGES

### System.jsx
- Translation helper: t()

---

## 📱 Responsive Design

```css
Breakpoints:
- Mobile: < 768px
- Tablet: 768px - 992px
- Desktop: > 992px

Units:
- vw (viewport width) for responsive sizing
- rem for typography
- px for fixed elements
```

---

## 🔐 Authentication Flow

```
1. User clicks Login/Signup
2. Modal opens (LoginModel/SingUpModal)
3. Form submission → AxiosAPIService
4. Token stored in localStorage
5. AuthContext updates
6. User redirected/modal closes
7. Protected routes accessible
```

---

## 💳 Payment Flow

```
Deposit:
1. Open DepositModel
2. Select payment method (Bkash/Nagad/Rocket/Upay)
3. Enter amount
4. Submit → PaymenyContext
5. API call → GatWaySystem()
6. Redirect to payment gateway
7. Callback → Update balance

Withdrawal:
1. Open WidthrawModel
2. Enter amount
3. Verify eligibility
4. Submit → WidthrawPaymentContext
5. API call → GatWaySystemWidthrow()
6. Request processed
```

---

## 🎮 Game Launch Flow

```
1. User clicks game
2. Check authentication
3. API call → launch_gamePlayer
4. Receive game URL
5. Open LaunchGamePopup
6. Load game in iframe
7. Track session
8. On close → Refresh balance
```

---

## 📊 State Management

```
Global State (Context):
- AuthContext: User authentication & details
- GameContext: Game data & operations
- ModelContext: Modal visibility
- PaymenyContext: Deposit operations
- WidthrawPaymentContext: Withdrawal operations
- ChatContext: Chat functionality (commented)

Local State:
- Component-specific useState
- Form data
- UI states
```

---

## 🚀 Performance Optimizations

```
- Lazy loading: ClientLeyout
- Code splitting: Route-based
- Image optimization: SVG icons
- CSS optimization: Modular CSS
- API caching: Context-based
- WebSocket: Real-time updates
```

---

## 🔒 Security Features

```
- JWT token authentication
- Protected routes
- Input validation
- XSS prevention
- CSRF protection
- Secure API calls
- Token refresh mechanism
```

---

## 📝 File Naming Conventions

```
Components: PascalCase.jsx (e.g., LoginModel.jsx)
Utilities: camelCase.js (e.g., helper.js)
Contexts: PascalCase.js (e.g., AuthContext.js)
Styles: kebab-case.css (e.g., client-style.css)
Constants: UPPER_CASE (e.g., API_BASE_URL)
```

---

## 🎨 CSS Architecture

```
Global Styles:
- App.css (Theme variables)
- index.css (Reset & base)

Component Styles:
- Client_style.css (Client components)
- SideBar.css (Sidebar specific)
- myslide.css, slider.css (Carousels)

Inline Styles:
- Dynamic styles
- Conditional rendering
```

---

## 📚 Dependencies Overview

```
Core:
- React
- React Router DOM
- Axios

UI:
- React Responsive (Media queries)
- Custom components

Real-time:
- Socket.io-client

Utilities:
- Web Vitals
- Testing Library
```

---

## 🔄 Data Flow

```
User Action
    ↓
Component Event Handler
    ↓
Context Action (if global)
    ↓
API Service Call
    ↓
Backend Processing
    ↓
Response Handling
    ↓
State Update
    ↓
UI Re-render
```

---

## 📖 Best Practices

1. **Component Organization**: Keep components small and focused
2. **State Management**: Use contexts for global state
3. **API Calls**: Centralize in AxiosAPIService
4. **Error Handling**: Consistent error messages
5. **Styling**: Follow theme configuration
6. **Code Reusability**: Extract common logic
7. **Performance**: Lazy load heavy components
8. **Security**: Validate all inputs
9. **Documentation**: Comment complex logic
10. **Testing**: Write tests for critical paths

---

## 🎯 Quick Reference

### Opening a Modal
```javascript
const { openModal } = useModal();
openModal('LoginModel');
```

### Closing a Modal
```javascript
const { closeModal } = useModal();
closeModal();
```

### Getting User Data
```javascript
const { userDetails, isAuthenticated } = useAuth();
```

### Making API Calls
```javascript
import { LoginUser } from './Component/Axios-API-Service/AxiosAPIService';
const result = await LoginUser(username, password);
```

### Using Helper Functions
```javascript
import { formatCurrency, formatDate } from './Utils/Helper';
const formatted = formatCurrency(1000, 'BDT'); // ৳1,000.00
```

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Theme**: Superbaji.club (Red & Gold)
