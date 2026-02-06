// Application Constants for Superbaji.club Theme

// API Configuration
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1';
export const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

// Theme Colors - Superbaji.club Red & Gold
export const THEME_COLORS = {
  primary: '#c8102e',           // Red
  primaryDark: '#a00d24',       // Dark Red
  secondary: '#d4af37',         // Gold
  secondaryDark: '#b8941f',     // Dark Gold
  background: '#1a1a2e',        // Dark Blue
  backgroundLight: '#16213e',   // Light Dark Blue
  backgroundDark: '#0f1419',    // Darker Blue
  text: '#ffffff',              // White
  textSecondary: '#b1c7e0',     // Light Blue
  textMuted: '#6f8199',         // Muted Blue
  success: '#4fa920',           // Green
  error: '#dd4749',             // Red Error
  warning: '#f17913',           // Orange
  info: '#44cafc',              // Light Blue
};

// Game Categories
export const GAME_CATEGORIES = [
  { id: 'slots', name: 'Slots', icon: 'slots' },
  { id: 'live-casino', name: 'Live Casino', icon: 'live-casino' },
  { id: 'sports', name: 'Sports', icon: 'sports' },
  { id: 'fishing', name: 'Fishing', icon: 'fishing' },
  { id: 'table', name: 'Table Games', icon: 'table' },
  { id: 'crash', name: 'Crash Games', icon: 'crash' },
  { id: 'lottery', name: 'Lottery', icon: 'lottery' },
  { id: 'arcade', name: 'Arcade', icon: 'arcade' },
];

// Payment Methods
export const PAYMENT_METHODS = {
  BKASH: 'bkash',
  NAGAD: 'nagad',
  ROCKET: 'rocket',
  UPAY: 'upay',
  BANK: 'bank',
};

// Currency Options
export const CURRENCIES = [
  { code: 'BDT', symbol: '৳', name: 'Bangladeshi Taka' },
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
];

// Language Options
export const LANGUAGES = [
  { code: 'en', name: 'English', flag: 'BD' },
  { code: 'bn', name: 'বাংলা', flag: 'BD' },
  { code: 'hi', name: 'हिन्दी', flag: 'IN' },
];

// Transaction Types
export const TRANSACTION_TYPES = {
  DEPOSIT: 'deposit',
  WITHDRAWAL: 'withdrawal',
  BONUS: 'bonus',
  WIN: 'win',
  LOSS: 'loss',
  REFUND: 'refund',
};

// Transaction Status
export const TRANSACTION_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
  REJECTED: 'rejected',
};

// Bet Status
export const BET_STATUS = {
  PENDING: 'pending',
  WON: 'won',
  LOST: 'lost',
  CANCELLED: 'cancelled',
  VOID: 'void',
};

// User Roles
export const USER_ROLES = {
  PLAYER: 'player',
  AGENT: 'agent',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
};

// VIP Levels
export const VIP_LEVELS = [
  { level: 0, name: 'Bronze', minDeposit: 0, color: '#cd7f32' },
  { level: 1, name: 'Silver', minDeposit: 10000, color: '#c0c0c0' },
  { level: 2, name: 'Gold', minDeposit: 50000, color: '#ffd700' },
  { level: 3, name: 'Platinum', minDeposit: 100000, color: '#e5e4e2' },
  { level: 4, name: 'Diamond', minDeposit: 500000, color: '#b9f2ff' },
  { level: 5, name: 'Crown', minDeposit: 1000000, color: '#ff6b6b' },
];

// Promotion Types
export const PROMOTION_TYPES = {
  WELCOME_BONUS: 'welcome_bonus',
  DEPOSIT_BONUS: 'deposit_bonus',
  CASHBACK: 'cashback',
  FREE_SPINS: 'free_spins',
  REFERRAL: 'referral',
  VIP_BONUS: 'vip_bonus',
  RELOAD_BONUS: 'reload_bonus',
};

// Modal Names
export const MODAL_NAMES = {
  LOGIN: 'LoginModel',
  SIGNUP: 'SingUpModal',
  DEPOSIT: 'DepositModel',
  WITHDRAWAL: 'WidthrawModel',
  PROFILE: 'ProfileModel',
  MY_PROFILE: 'MyProfileModel',
  INBOX: 'InboxModel',
  PROMOTIONS: 'Promotions',
  TERMS: 'TermsAndConditions',
  BETTING_RECORD: 'BettingRecordModal',
  TRANSACTION_RECORD: 'TransactionRecordModal',
  TURNOVER: 'TurnOverModal',
  GIFT_POINTS: 'GiftPointsModel',
  REFERRAL_BONUS: 'RefferBonusModel',
  BKASH: 'Bkash',
  NAGAD: 'Nagad',
  ROCKET: 'Rocket',
  UPAY: 'Upay',
  FORGET_PASSWORD: 'ForgetPasswordModal',
  RESET_PASSWORD: 'ResetPasswordPopup',
  ADD_EMAIL: 'AddEmailModel',
  ADD_MOBILE: 'AddMobileNumberModel',
  ADD_NAME: 'AddNameModel',
  ADD_BIRTHDAY: 'AddBirthdayModal',
  VERIFY_OTP: 'VerifyOptPage',
  VERIFY_EMAIL_OTP: 'VerifyOptPageEmail',
  SEND_EMAIL_OTP: 'SendEmailOtp',
  CURRENCY_LANGUAGE: 'CurrencyLanguageSelector',
  SIDE_NAV: 'SideNavPopUp',
  LAUNCH_GAME: 'LaunchGamePopup',
};

// Validation Rules
export const VALIDATION_RULES = {
  USERNAME: {
    minLength: 4,
    maxLength: 20,
    pattern: /^[a-zA-Z0-9_]+$/,
  },
  PASSWORD: {
    minLength: 6,
    maxLength: 50,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
  },
  PHONE: {
    pattern: /^(\+?88)?01[3-9]\d{8}$/,
  },
  EMAIL: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  AMOUNT: {
    min: 100,
    max: 1000000,
  },
};

// Local Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  LANGUAGE: 'language',
  CURRENCY: 'currency',
  THEME: 'theme',
  REFERRAL_CODE: 'referralCode',
  LAST_LOGIN: 'lastLogin',
};

// Session Storage Keys
export const SESSION_KEYS = {
  GAME_SESSION: 'gameSession',
  TEMP_DATA: 'tempData',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_CREDENTIALS: 'Invalid username or password.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  INSUFFICIENT_BALANCE: 'Insufficient balance.',
  INVALID_AMOUNT: 'Invalid amount entered.',
  REQUIRED_FIELD: 'This field is required.',
  INVALID_EMAIL: 'Invalid email address.',
  INVALID_PHONE: 'Invalid phone number.',
  PASSWORD_MISMATCH: 'Passwords do not match.',
  WEAK_PASSWORD: 'Password must contain uppercase, lowercase, and numbers.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful!',
  SIGNUP_SUCCESS: 'Account created successfully!',
  DEPOSIT_SUCCESS: 'Deposit request submitted successfully!',
  WITHDRAWAL_SUCCESS: 'Withdrawal request submitted successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  PASSWORD_CHANGED: 'Password changed successfully!',
  EMAIL_VERIFIED: 'Email verified successfully!',
  PHONE_VERIFIED: 'Phone number verified successfully!',
};

// Game Providers
export const GAME_PROVIDERS = [
  'pragmatic-play',
  'evolution',
  'netent',
  'microgaming',
  'playtech',
  'jdb',
  'pg-soft',
  'jili',
  'spade-gaming',
  'cq9',
  'habanero',
  'red-tiger',
  'yggdrasil',
];

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
};

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM DD, YYYY',
  DISPLAY_WITH_TIME: 'MMM DD, YYYY HH:mm',
  API: 'YYYY-MM-DD',
  API_WITH_TIME: 'YYYY-MM-DD HH:mm:ss',
};

// Regex Patterns
export const REGEX_PATTERNS = {
  USERNAME: /^[a-zA-Z0-9_]{4,20}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_BD: /^(\+?88)?01[3-9]\d{8}$/,
  NUMBERS_ONLY: /^\d+$/,
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
};

// Image Paths
export const IMAGE_PATHS = {
  LOGO: '/assets/images/logo.png',
  DEFAULT_AVATAR: '/assets/images/default-avatar.png',
  PAYMENT_ICONS: '/assets/images/payment/',
  GAME_ICONS: '/assets/images/games/',
  FLAG_ICONS: '/assets/images/flags/',
};

// Social Media Links
export const SOCIAL_LINKS = {
  FACEBOOK: 'https://facebook.com/superbaji',
  TWITTER: 'https://twitter.com/superbaji',
  INSTAGRAM: 'https://instagram.com/superbaji',
  TELEGRAM: 'https://t.me/superbaji',
  WHATSAPP: 'https://wa.me/1234567890',
};

// Support
export const SUPPORT = {
  EMAIL: 'support@superbaji.club',
  PHONE: '+880 1234567890',
  LIVE_CHAT: true,
  WORKING_HOURS: '24/7',
};

// Feature Flags
export const FEATURES = {
  LIVE_CHAT: true,
  SPORTS_BETTING: true,
  CRYPTO_PAYMENT: false,
  REFERRAL_PROGRAM: true,
  VIP_PROGRAM: true,
  TOURNAMENTS: true,
  MOBILE_APP: true,
};

export default {
  API_BASE_URL,
  SOCKET_URL,
  THEME_COLORS,
  GAME_CATEGORIES,
  PAYMENT_METHODS,
  CURRENCIES,
  LANGUAGES,
  TRANSACTION_TYPES,
  TRANSACTION_STATUS,
  BET_STATUS,
  USER_ROLES,
  VIP_LEVELS,
  PROMOTION_TYPES,
  MODAL_NAMES,
  VALIDATION_RULES,
  STORAGE_KEYS,
  SESSION_KEYS,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  GAME_PROVIDERS,
  PAGINATION,
  DATE_FORMATS,
  REGEX_PATTERNS,
  IMAGE_PATHS,
  SOCIAL_LINKS,
  SUPPORT,
  FEATURES,
};
