import { useEffect, useState } from "react";
import { fallbackPortfolio } from "../data/fallbackData";
import { fetchPortfolio } from "../services/api";

export default function usePortfolio() {
  const [state, setState] = useState({
    data: fallbackPortfolio,
    loading: true,
    source: "fallback",
    error: ""
  });

  useEffect(() => {
    const controller = new AbortController();

    fetchPortfolio(controller.signal)
      .then((data) => setState({ data, loading: false, source: "api", error: "" }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setState({
            data: fallbackPortfolio,
            loading: false,
            source: "fallback",
            error: "The local API is unavailable. Verified portfolio content is shown from the bundled fallback."
          });
        }
      });

    return () => controller.abort();
  }, []);

  return state;
}

