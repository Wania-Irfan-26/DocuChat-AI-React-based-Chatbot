// API base URL — set VITE_API_URL in your .env for production
// e.g. VITE_API_URL=https://your-backend.onrender.com
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default API_BASE_URL;
