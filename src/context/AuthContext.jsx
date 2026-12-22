import { createContext, useState, useEffect, useContext } from "react";
import { apiFetch, clearCsrfToken, setUnauthorizedHandler } from "../api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // CHANGED: null means "nobody logged in" ({} was truthy, so it looked like a user)
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // CHANGED: derived from user, not stored separately, so the two can never disagree
  const isAuthenticated = !!user;

  // NEW: when apiFetch sees a 401 on a protected call, clear the user.
  // ProtectedRoute then redirects to /auth/login on its own (and remembers `from`).
  useEffect(() => {
    setUnauthorizedHandler(() => setUser(null));
    return () => setUnauthorizedHandler(null);
  }, []);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const data = await apiFetch("auth/me");
      setUser(data?.user ?? null);
    } catch (error) {
      console.error("Session check failed:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (loginPayload) => {
    try {
      const data = await apiFetch("auth/login", {
        method: "POST",
        body: loginPayload,
      });
      clearCsrfToken(); // new session, so fetch a fresh token next time

      if (data?.user) {
        setUser(data.user);
        return { success: true };
      }
      // CHANGED: previously returned undefined here, which crashed `result.success` in AuthPage
      return { success: false, message: "Login failed", status: undefined };
    } catch (error) {
      return {
        success: false,
        // CHANGED: error.data is null when the server is down, so use ?.
        message: error.data?.error ?? "Server error",
        status: error.status, // CHANGED: was the typo `stauts`
      };
    }
  };

  const logout = async () => {
    try {
      await apiFetch("auth/logout", { method: "POST" });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      clearCsrfToken();
      setUser(null); // Clear local state regardless of server response
    }
  };

  const register = async (registerPayload) => {
    try {
      const data = await apiFetch("auth/register", {
        method: "POST",
        body: registerPayload,
      });
      return { success: true, message: data?.message };
    } catch (error) {
      return {
        success: false,
        message: error.data?.error ?? "Server error",
        status: error.status,
      };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        setUser,
        isAuthenticated,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
