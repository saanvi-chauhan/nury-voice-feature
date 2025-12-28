import { Platform, Dimensions, PixelRatio } from 'react-native';

// Device information
export const deviceInfo = {
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
  isWeb: Platform.OS === 'web',
  version: Platform.Version,
};

// Screen dimensions
export const screenDimensions = {
  width: Dimensions.get('window').width,
  height: Dimensions.get('window').height,
  isSmallDevice: Dimensions.get('window').width < 375,
  isLargeDevice: Dimensions.get('window').width >= 768,
};

// Normalize font size for different screen sizes
export const normalizeFont = (size) => {
  const scale = screenDimensions.width / 375; // Base width (iPhone X)
  const newSize = size * scale;
  
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
};

// Format date/time
export const formatDate = (dateString, format = 'short') => {
  const date = new Date(dateString);
  
  const options = {
    short: { month: 'short', day: 'numeric' },
    long: { year: 'numeric', month: 'long', day: 'numeric' },
    full: { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    },
  };
  
  return date.toLocaleDateString('en-US', options[format] || options.short);
};

export const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
};

export const getRelativeTime = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return formatDate(dateString);
};

// Validation helpers
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return phoneRegex.test(phone);
};

export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordRegex.test(password);
};

// String helpers
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const truncate = (str, maxLength = 50, suffix = '...') => {
  if (!str || str.length <= maxLength) return str;
  return str.substring(0, maxLength).trim() + suffix;
};

export const slugify = (str) => {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Number helpers
export const formatNumber = (num, decimals = 0) => {
  if (num === null || num === undefined) return '0';
  return num.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export const formatCurrency = (amount, currency = 'INR') => {
  const symbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹',
  };
  
  return `${symbols[currency] || currency} ${formatNumber(amount, 2)}`;
};

export const formatPercentage = (value, decimals = 1) => {
  return `${formatNumber(value, decimals)}%`;
};

// Calculate BMI
export const calculateBMI = (weightKg, heightCm) => {
  if (!weightKg || !heightCm) return null;
  const heightM = heightCm / 100;
  return (weightKg / (heightM * heightM)).toFixed(1);
};

export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

// Calculate calories needed for weight loss
export const calculateDailyCalories = (weightKg, heightCm, age, gender, activityLevel, goal) => {
  // Mifflin-St Jeor Equation
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  }
  
  // Activity multipliers
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    veryActive: 1.9,
  };
  
  let tdee = bmr * (activityMultipliers[activityLevel] || 1.2);
  
  // Adjust for goal
  if (goal === 'weight_loss') {
    tdee -= 500; // 500 calorie deficit for ~0.5kg loss per week
  } else if (goal === 'weight_gain') {
    tdee += 500;
  }
  
  return Math.round(tdee);
};

// Calculate macros
export const calculateMacros = (calories, goal) => {
  let proteinPercent, carbsPercent, fatPercent;
  
  if (goal === 'weight_loss') {
    proteinPercent = 0.30; // 30%
    fatPercent = 0.30; // 30%
    carbsPercent = 0.40; // 40%
  } else if (goal === 'muscle_gain') {
    proteinPercent = 0.35;
    fatPercent = 0.25;
    carbsPercent = 0.40;
  } else {
    proteinPercent = 0.25;
    fatPercent = 0.30;
    carbsPercent = 0.45;
  }
  
  return {
    protein: Math.round((calories * proteinPercent) / 4), // 4 cal per gram
    carbs: Math.round((calories * carbsPercent) / 4),
    fat: Math.round((calories * fatPercent) / 9), // 9 cal per gram
  };
};

// Array helpers
export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {});
};

export const sortBy = (array, key, order = 'asc') => {
  return [...array].sort((a, b) => {
    if (order === 'asc') {
      return a[key] > b[key] ? 1 : -1;
    } else {
      return a[key] < b[key] ? 1 : -1;
    }
  });
};

export const removeDuplicates = (array, key) => {
  if (key) {
    return array.filter((item, index, self) => 
      index === self.findIndex((t) => t[key] === item[key])
    );
  }
  return [...new Set(array)];
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle function
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Deep clone object
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

// Check if object is empty
export const isEmpty = (obj) => {
  if (obj === null || obj === undefined) return true;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  return false;
};

// Generate unique ID
export const generateId = () => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Sleep/delay function
export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Retry function with exponential backoff
export const retryWithBackoff = async (fn, maxRetries = 3, delay = 1000) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await sleep(delay * Math.pow(2, i));
    }
  }
};

// Color helpers
export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

export const rgbToHex = (r, g, b) => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

// Network helpers
export const isConnected = async () => {
  // Note: You'll need to install @react-native-community/netinfo for this
  try {
    const response = await fetch('https://www.google.com', { method: 'HEAD' });
    return response.ok;
  } catch (error) {
    return false;
  }
};

// Error handling
export const handleError = (error, customMessage) => {
  console.error('Error:', error);
  
  if (error.code === 'auth/user-not-found') {
    return 'User not found';
  } else if (error.code === 'auth/wrong-password') {
    return 'Incorrect password';
  } else if (error.code === 'auth/email-already-in-use') {
    return 'Email already in use';
  } else if (error.code === 'auth/weak-password') {
    return 'Password is too weak';
  } else if (error.code === 'auth/network-request-failed') {
    return 'Network error. Please check your connection';
  }
  
  return customMessage || error.message || 'An error occurred';
};

// Health data helpers
export const getHealthAdvice = (bmi, goal) => {
  const category = getBMICategory(bmi);
  
  const advice = {
    Underweight: 'Focus on nutrient-dense foods and strength training to build healthy weight.',
    Normal: 'Maintain your healthy weight with balanced nutrition and regular exercise.',
    Overweight: 'Create a modest calorie deficit with increased physical activity.',
    Obese: 'Consult with a healthcare provider for a personalized weight loss plan.',
  };
  
  return advice[category] || 'Maintain a balanced diet and active lifestyle.';
};

export const getWaterIntake = (weightKg, activityLevel = 'moderate') => {
  // Base calculation: 30-35ml per kg
  let baseIntake = weightKg * 33; // ml per day
  
  // Adjust for activity level
  const activityMultipliers = {
    low: 1.0,
    moderate: 1.2,
    high: 1.5,
  };
  
  const totalIntake = baseIntake * (activityMultipliers[activityLevel] || 1.2);
  
  return {
    ml: Math.round(totalIntake),
    liters: (totalIntake / 1000).toFixed(1),
    glasses: Math.round(totalIntake / 250), // 250ml per glass
  };
};

// Export all helpers
export default {
  deviceInfo,
  screenDimensions,
  normalizeFont,
  formatDate,
  formatTime,
  getRelativeTime,
  validateEmail,
  validatePhone,
  validatePassword,
  capitalize,
  truncate,
  slugify,
  formatNumber,
  formatCurrency,
  formatPercentage,
  calculateBMI,
  getBMICategory,
  calculateDailyCalories,
  calculateMacros,
  groupBy,
  sortBy,
  removeDuplicates,
  debounce,
  throttle,
  deepClone,
  isEmpty,
  generateId,
  sleep,
  retryWithBackoff,
  hexToRgb,
  rgbToHex,
  isConnected,
  handleError,
  getHealthAdvice,
  getWaterIntake,
};