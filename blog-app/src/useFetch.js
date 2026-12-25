import { useState, useEffect } from "react";

// Loads JSON from a URL. Pass null to skip the request.
export default function useFetch(url) {
  const [state, setState] = useState({ url: null, data: null, error: "" });

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(res.status === 404 ? "Post not found." : "Could not load. Try refreshing.");
        return res.json();
      })
      .then((data) => setState({ url, data, error: "" }))
      .catch((err) => {
        if (err.name !== "AbortError") setState({ url, data: null, error: err.message });
      });

    return () => controller.abort(); // cancel if the user leaves the page
  }, [url]);

  const loading = Boolean(url) && state.url !== url;
  return { data: state.data, error: state.error, loading };
}
