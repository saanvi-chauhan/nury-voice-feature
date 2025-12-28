
export const LANGUAGES = [
    {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      flag: '🇬🇧',
      voiceCode: 'en-US',
    },
    {
      code: 'hi',
      name: 'Hindi',
      nativeName: 'हिन्दी',
      flag: '🇮🇳',
      voiceCode: 'hi-IN',
    },
    {
      code: 'ta',
      name: 'Tamil',
      nativeName: 'தமிழ்',
      flag: '🇮🇳',
      voiceCode: 'ta-IN',
    },
    {
      code: 'te',
      name: 'Telugu',
      nativeName: 'తెలుగు',
      flag: '🇮🇳',
      voiceCode: 'te-IN',
    },
    {
      code: 'kn',
      name: 'Kannada',
      nativeName: 'ಕನ್ನಡ',
      flag: '🇮🇳',
      voiceCode: 'kn-IN',
    },
    {
      code: 'ml',
      name: 'Malayalam',
      nativeName: 'മലയാളം',
      flag: '🇮🇳',
      voiceCode: 'ml-IN',
    },
    {
      code: 'bn',
      name: 'Bengali',
      nativeName: 'বাংলা',
      flag: '🇮🇳',
      voiceCode: 'bn-IN',
    },
    {
      code: 'gu',
      name: 'Gujarati',
      nativeName: 'ગુજરાતી',
      flag: '🇮🇳',
      voiceCode: 'gu-IN',
    },
    {
      code: 'mr',
      name: 'Marathi',
      nativeName: 'मराठी',
      flag: '🇮🇳',
      voiceCode: 'mr-IN',
    },
    {
      code: 'pa',
      name: 'Punjabi',
      nativeName: 'ਪੰਜਾਬੀ',
      flag: '🇮🇳',
      voiceCode: 'pa-IN',
    },
  ];
  
  // Get language by code
  export const getLanguageByCode = (code) => {
    return LANGUAGES.find(lang => lang.code === code) || LANGUAGES[0];
  };
  
  // Get voice code for speech synthesis
  export const getVoiceCode = (languageCode) => {
    const language = getLanguageByCode(languageCode);
    return language.voiceCode;
  };
  
  // Translation strings (expandable)
  export const TRANSLATIONS = {
    en: {
      welcome: 'Welcome',
      signIn: 'Sign In',
      signOut: 'Sign Out',
      home: 'Home',
      profile: 'Profile',
      settings: 'Settings',
      community: 'Community',
      goals: 'Goals',
      meals: 'Meals',
      workouts: 'Workouts',
      voiceChat: 'Voice Chat',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      share: 'Share',
      search: 'Search',
    },
    hi: {
      welcome: 'स्वागत है',
      signIn: 'साइन इन करें',
      signOut: 'साइन आउट',
      home: 'होम',
      profile: 'प्रोफाइल',
      settings: 'सेटिंग्स',
      community: 'समुदाय',
      goals: 'लक्ष्य',
      meals: 'भोजन',
      workouts: 'व्यायाम',
      voiceChat: 'वॉयस चैट',
      loading: 'लोड हो रहा है...',
      error: 'त्रुटि',
      success: 'सफलता',
      cancel: 'रद्द करें',
      save: 'सेव करें',
      delete: 'हटाएं',
      edit: 'संपादित करें',
      share: 'शेयर करें',
      search: 'खोजें',
    },
    // Add more languages as needed
  };
  
  // Get translation
  export const translate = (key, languageCode = 'en') => {
    return TRANSLATIONS[languageCode]?.[key] || TRANSLATIONS.en[key] || key;
  };