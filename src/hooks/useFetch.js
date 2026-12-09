import { useState, useEffect } from "react";

// Reusable hook: fetches a URL and tracks data, loading and error states
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // request was cancelled
        setError("Could not load data. Please check your connection and try again.");
        setLoading(false);
      });

    return () => controller.abort(); // cleanup
  }, [url]);

  return { data, loading, error };
}