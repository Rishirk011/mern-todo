const configuredUrl = import.meta.env.VITE_API_URL || "https://mern-todo-dlk6.onrender.com";
const API_BASE_URL = configuredUrl.replace(/\/+$/, "") + "/";

export default API_BASE_URL;

