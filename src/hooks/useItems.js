import { useCallback, useEffect, useState } from "react";
import { getItems } from "../services/api";
export default function useItems() {
  const [items, setItems] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      setItems(await getItems());
    } catch (e) {
      setError(e.message || "Dịch vụ tủ đồ hiện không khả dụng.");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  return { items, setItems, loading, error, reload: load };
}
