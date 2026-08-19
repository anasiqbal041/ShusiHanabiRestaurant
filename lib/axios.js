import axios from "axios";

const API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_SERVER_ADDRESS ||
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
