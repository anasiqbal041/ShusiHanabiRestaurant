import axios from "axios";
import { API_ORIGIN } from "./menuData";

const api = axios.create({
  baseURL: `${API_ORIGIN}/api`,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
});

export { API_ORIGIN };
export default api;
