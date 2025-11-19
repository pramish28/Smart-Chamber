import React, { createContext, useState } from "react";
import { loginApi, signupApi } from "../api/authApi.js";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    try {
      const res = await loginApi(email, password);
      setUser(res.data.user);
      alert("Login successful!");
    } catch (err) {
      alert("Login failed!");
    }
  };

  const signup = async (data) => {
    try {
      const res = await signupApi(data);
      setUser(res.data.user);
      alert("Signup successful!");
    } catch (err) {
      alert("Signup failed!");
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup }}>
      {children}
    </AuthContext.Provider>
  );
}
