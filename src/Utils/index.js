// Central export file for all utilities
// Import utilities from this file for cleaner imports

// Router
export { default as Router } from './Router';

// System Context
export { default as System, useSystem } from './System';

// Helper Functions
export {
  formatCurrency,
  formatDate,
  truncateText,
  isValidEmail,
  isValidPhone,
  generateRandomString,
  debounce,
  getGameCategoryIcon,
  copyToClipboard,
  formatNumber,
  getTimeAgo,
  isMobileDevice,
  scrollToTop,
  getStorageItem,
  setStorageItem,
  removeStorageItem,
} from './Helper';

// Constants
export {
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
} from './Constants';

// Default exports
export { default as Helper } from './Helper';
export { default as Constants } from './Constants';
