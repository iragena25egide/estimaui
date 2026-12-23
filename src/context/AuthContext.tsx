import React, { createContext, useContext, useState, useEffect } from "react";
import API from "./axios";

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  initialLoading: boolean;
  isViewer: boolean;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<any>;
  verifyOtp: (email: string, code: string) => Promise<any>;
  signup: (data: any) => Promise<any>;
  startSignup: (data: any) => Promise<any>;
  completeSignup: (data: any, password?: string) => Promise<any>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_BASE = "https://194-164-72-181.sslip.io/api/estimaApp";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem("authToken"));
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem("authToken");
      if (!storedToken) {
        setInitialLoading(false);
        return;
      }

      try {
        const res = await API.get("/auth/me");
        setUser(res.data);
        setToken(storedToken);
      } catch (err) {
        console.error("Session verification failed:", err);
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
      } finally {
        setInitialLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await API.post("/auth/login", { email, password });
    if (res.data?.accessToken) {
      localStorage.setItem("authToken", res.data.accessToken);
      setToken(res.data.accessToken);
      if (res.data.user) {
        setUser(res.data.user);
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
    }
    return res.data;
  };

  const verifyOtp = async (email: string, code: string) => {
    const res = await API.post("/auth/verify-otp", { email, code });
    if (res.data?.accessToken) {
      localStorage.setItem("authToken", res.data.accessToken);
      setToken(res.data.accessToken);
      if (res.data.user) {
        setUser(res.data.user);
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
    }
    return res.data;
  };

  const signup = async (data: any) => {
    const res = await API.post("/auth/signup", data);
    return res.data;
  };

  const startSignup = async (data: any) => {
    return signup(data);
  };

  const completeSignup = async (dataOrEmail: any, password?: string) => {
    const payload = typeof dataOrEmail === "object" ? dataOrEmail : { email: dataOrEmail, password };
    return signup(payload);
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    window.location.href = "/auth";
  };

  const isViewer = user?.role === "VIEWER";
  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ user, token, initialLoading, isViewer, isAuthenticated, login, verifyOtp, signup, startSignup, completeSignup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
