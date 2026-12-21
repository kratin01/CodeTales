import { useCallback, useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";

export default function useAdminData(endpoint, field) {
  const { axios } = useAppContext();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get("/api/admin/" + endpoint);
      setData(response.data.success ? response.data[field] : null);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [axios, endpoint, field]);

  useEffect(() => { refresh(); }, [refresh]);
  return { data, loading, refresh };
}
