// Environment Configuration for Superbaji.club

const development = {
  API_URL: 'http://localhost:5000/api/v1',
  SOCKET_URL: 'http://localhost:5000',
  ENVIRONMENT: 'development',
  DEBUG: true,
  ENABLE_LOGGING: true,
};

const production = {
  API_URL: 'https://api.superbaji.club/api/v1',
  SOCKET_URL: 'https://api.superbaji.club',
  ENVIRONMENT: 'production',
  DEBUG: false,
  ENABLE_LOGGING: false,
};

const staging = {
  API_URL: 'https://staging-api.superbaji.club/api/v1',
  SOCKET_URL: 'https://staging-api.superbaji.club',
  ENVIRONMENT: 'staging',
  DEBUG: true,
  ENABLE_LOGGING: true,
};

const getEnvironment = () => {
  const env = process.env.REACT_APP_ENV || process.env.NODE_ENV || 'development';
  
  switch (env) {
    case 'production':
      return production;
    case 'staging':
      return staging;
    case 'development':
    default:
      return development;
  }
};

const config = getEnvironment();

export default config;
