// client\src\context\AppContext.jsx

import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


axios.defaults.baseURL = import.meta.env.VITE_BASE_URL?.trim() || "/";
axios.defaults.timeout = 15000;

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();

  const [token, setToken] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const [input, setInput] = useState("");

  //This will fetch all blogs from the API on the initial render and store in setBlogs
  const fetchBlogs = async () => {
    setLoading(true);
    setUnavailable(false);
    try {
      const { data } = await axios.get("/api/blog/all");
      if (!data.success || !Array.isArray(data.blogs)) throw new Error("Invalid feed");
      setBlogs(data.blogs);
    } catch {
      setUnavailable(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
    //now we have to check the token so we can protect the admin routes
    const token = localStorage.getItem("token");
    if (token) {
      setToken(token);
      //so this token is now available for all axios requests
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
  }, []);

  const value = {
    axios,
    navigate,
    token,
    setToken,
    blogs,
    setBlogs,
    loading, unavailable, fetchBlogs,
    input,
    setInput,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
