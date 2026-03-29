// mobile/constants/api.js

// Production URL from Render
const PROD_API_URL = "https://wallet-api-1-56mh.onrender.com/api";

// Export the correct URL depending on environment
export const API_URL = __DEV__ ? PROD_API_URL : PROD_API_URL;