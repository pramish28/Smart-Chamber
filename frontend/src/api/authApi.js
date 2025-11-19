import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

export const loginApi = (email, password) => {
  return axios.post(`${API_URL}/login`, { email, password });
};

export const signupApi = (data) => {
  return axios.post(`${API_URL}/signup`, data);
};
