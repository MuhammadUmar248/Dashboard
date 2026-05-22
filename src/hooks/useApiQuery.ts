"use client";

import { useEffect, useState } from "react";

interface UseApiQueryResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Fetches JSON from a URL and ignores stale responses when deps change.
 * Uses an "ignore" flag instead of AbortController to avoid AbortError
 * noise in React Strict Mode and Next.js dev overlay.
 */
export function useApiQuery<T>(url: string): UseApiQueryResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }
        const json = (await response.json()) as T;
        if (!ignore) {
          setData(json);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, loading, error };
}
