import axios from "axios";

const API_ORIGIN = (
  process.env.REACT_APP_API_URL ||
  process.env.REACT_APP_SERVER_ADDRESS ||
  "http://localhost:5000"
)
  .replace(/\/$/, "")
  .replace(/\/api$/, "");

const api = axios.create({
  baseURL: `${API_ORIGIN}/api`,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
});

export { API_ORIGIN };
export default api;
