import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { AppContext } from "./AppContext";
import { readSaved } from "../stories";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL?.trim() || "/";
axios.defaults.timeout = 15000;

const savedKey = "codetales.saved.v1";

function getStored(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function updateStorage(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    toast("Browser storage unavailable. Changes will only last for this visit.");
  }
}

function setAuthorization(token) {
  if (token) axios.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete axios.defaults.headers.common.Authorization;
}

const initialToken = getStored("token");
setAuthorization(initialToken);

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setSession] = useState(initialToken);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const [saved, setSaved] = useState(() => readSaved(getStored(savedKey)));

  function setToken(value) {
    setAuthorization(value);
    setSession(value);
    updateStorage("token", value);
  }

  function toggleSaved(id) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [id, ...saved];
    setSaved(next);
    updateStorage(savedKey, JSON.stringify(next));
  }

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
    function syncSaved(event) {
      if (event.key === savedKey || event.key === null) setSaved(readSaved(event.newValue));
    }
    window.addEventListener("storage", syncSaved);
    return () => window.removeEventListener("storage", syncSaved);
  }, []);

  const value = {
    axios, navigate, token, setToken, blogs, loading, unavailable, fetchBlogs,
    saved, toggleSaved,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
