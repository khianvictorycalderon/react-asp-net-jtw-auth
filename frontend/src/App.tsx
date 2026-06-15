import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

export default function App() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="text-center flex flex-col gap-2">
        <h1 className="text-2xl font-bold">React + ASP NET JWT Auth</h1>
        
        <button
          className="
            cursor-pointer
            px-6 py-2
            bg-blue-600 text-white
            text-xl
            rounded-md
          "
        >
          Authenticate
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