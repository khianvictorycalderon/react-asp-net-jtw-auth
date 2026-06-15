import axios from "axios";
import { useEffect, useState } from "react";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // HARD CHECK AUTH (safe version)
  const checkAuth = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setIsAuthenticated(false);
      setLoading(false);
      return;
    }

    try {
      await api.get("/api/me");
      setIsAuthenticated(true);
    } catch {
      localStorage.removeItem("token");
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  // LOGIN (ONLY WORKS IF BACKEND IS RUNNING)
  const handleAuthenticate = async () => {
    try {
      const res = await api.post("/api/login", {
        username: "test",
        password: "test",
      });

      if (!res.data?.token) {
        throw new Error("No token returned");
      }

      localStorage.setItem("token", res.data.token);
      setIsAuthenticated(true);
    } catch (e) {
      console.error("Login failed:", e);
      localStorage.removeItem("token");
      setIsAuthenticated(false);
    }
  };

  const handleFetchData = async () => {
    try {
      const res = await api.get("/api/data");
      alert(res.data.message);
    } catch (e) {
      console.error("Fetch failed:", e);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-bold">JWT Auth Test</h1>

      <p>
        Status:{" "}
        <span className={isAuthenticated ? "text-green-600" : "text-red-600"}>
          {isAuthenticated ? "Authenticated" : "Not Authenticated"}
        </span>
      </p>

      {!isAuthenticated ? (
        <button
          onClick={handleAuthenticate}
          className="cursor-pointer px-6 py-2 bg-blue-600 text-white rounded-md"
        >
          Login
        </button>
      ) : (
        <button
          onClick={handleLogout}
          className="cursor-pointer px-6 py-2 bg-red-600 text-white rounded-md"
        >
          Logout
        </button>
      )}

      <button
        onClick={handleFetchData}
        className="cursor-pointer px-6 py-2 bg-green-600 text-white rounded-md"
      >
        Fetch Data
      </button>
    </div>
  );
}