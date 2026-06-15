import axios from "axios";
import { useEffect, useState } from "react";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export default function App() {

  // By default, user is not authenticated
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const checkAuth = async() => {
    try {

      const res = await api.get("/api/me");
      
      if (res.data.isAuthenticated == true) {
        setIsAuthenticated(true);
      } else {
        console.warn("User is not authenticated");
      }

    } catch (e: unknown) {
      console.error(`Fetch failed: ${String(e)}`);
    }
  }

  const handleAuthenticate = async() => {
    try {
      await api.post("/api/me");
      setIsAuthenticated(true);
    } catch (e: unknown) {
      console.error(`Authentication failed: ${String(e)}`);
      setIsAuthenticated(false);
    }
  }

  const handleFetchData = async() => {
    try {
      const res = await api.get("/api/data");
      alert(`${res.data.message}`);
    } catch (e: unknown) {
      console.error(`Fetch failed: ${String(e)}`);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="text-center flex flex-col gap-2">
        <h1 className="text-2xl font-bold">React + ASP NET JWT Auth</h1>
        
        <button
          className={`
            cursor-pointer
            px-6 py-2
            ${isAuthenticated ? "bg-red-600" : "bg-blue-600"} text-white
            text-xl
            rounded-md
          `}
        >
          {isAuthenticated ? "Remove Authentication" : "Authenticate"}
        </button>
        
        <button
          className="
            cursor-pointer
            px-6 py-2
            bg-green-600 text-white
            text-xl
            rounded-md
          "
        >
          Fetch Data
        </button>

      </div>
    </div>
  );
}