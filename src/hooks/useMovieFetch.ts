import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  getCacheKey,
  getPersistedState,
  pruneSearchCache,
  setPersistedState,
} from "../helpers";
import type { MoviesState } from "./props";
import { moviesState } from "./props";

type Fetcher = (page: number, searchTerm: string) => Promise<MoviesState>;

export interface MovieFetchResult {
  state: MoviesState;
  loading: boolean;
  error: boolean;
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  setIsLoadingMore: (value: boolean) => void;
}

function useMovieFetch(
  fetcher: Fetcher,
  cachePrefix: string,
  sortByDate = false,
): MovieFetchResult {
  const [error, setError] = useState(false);
  // The search term Load More was clicked for, or null when it isn't running.
  const [loadMoreTerm, setLoadMoreTerm] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTermState] = useState("");
  const [state, setState] = useState(moviesState);
  // Only the latest request may update state or the cache.
  const latestRequestId = useRef(0);
  // A click can land just before a new term renders. Comparing the terms keeps
  // it from requesting the next page of the new search.
  const isLoadingMore = loadMoreTerm === searchTerm;

  const setIsLoadingMore = useCallback(
    (value: boolean) => {
      setLoadMoreTerm(value ? searchTerm : null);
    },
    [searchTerm],
  );

  // Cancel Load More for good, so returning to its term doesn't restart it.
  const setSearchTerm = useCallback((value: React.SetStateAction<string>) => {
    setLoadMoreTerm(null);
    setSearchTermState(value);
  }, []);

  const fetchMovies = useCallback(
    async (page: number, searchTerm = "") => {
      const requestId = ++latestRequestId.current;

      try {
        setError(false);
        setLoading(true);

        const movies = await fetcher(page, searchTerm);
        if (requestId !== latestRequestId.current) return;

        // The API can send an error body with a 200 status. Fail here, because
        // an error thrown while rendering would blank the page.
        if (!Array.isArray(movies.results))
          throw new Error(`No movie list in the response for page ${page}`);

        if (sortByDate) {
          const getTime = (date: string) => {
            const t = new Date(date).getTime();
            return isNaN(t) ? -Infinity : t;
          };

          movies.results.sort(
            (a, b) => getTime(b.release_date) - getTime(a.release_date),
          );
        }

        setState((prev) => {
          if (page === 1) return movies;

          // Page 1 can come from an older cache, so a later page may repeat
          // movies that are already listed.
          const listedIds = new Set(prev.results.map(({ id }) => id));
          const added = movies.results.filter(({ id }) => !listedIds.has(id));
          return { ...movies, results: [...prev.results, ...added] };
        });

        // Save here, where the results and their search term always match.
        if (movies.page === 1 && movies.results.length > 0) {
          setPersistedState(getCacheKey(cachePrefix, searchTerm), movies);
          if (searchTerm) pruneSearchCache(cachePrefix);
        }
      } catch (err) {
        if (requestId !== latestRequestId.current) return;
        setError(true);
        console.error("Failed to fetch movies:", err);
      } finally {
        if (requestId === latestRequestId.current) {
          setLoading(false);
          setLoadMoreTerm(null);
        }
      }
    },
    [cachePrefix, fetcher, sortByDate],
  );

  useEffect(() => {
    const load = async () => {
      const cacheKey = getCacheKey(cachePrefix, searchTerm);
      const cached = getPersistedState<MoviesState>(cacheKey);

      if (cached) {
        // Grabbing from localStorage. No new request starts here, so clear the
        // dropped request's spinner and any earlier error.
        setError(false);
        setLoading(false);
        setState(cached);
        // Restart the entry's TTL each time it is used.
        setPersistedState(cacheKey, cached);
        return;
      }

      // Grabbing from API
      setState(moviesState);
      await fetchMovies(1, searchTerm);
    };

    void load();

    // Drop any pending request when the search changes or the page is left.
    return () => {
      latestRequestId.current += 1;
    };
  }, [searchTerm, fetchMovies, cachePrefix]);

  useEffect(() => {
    if (!isLoadingMore) return;

    const loadMore = async () => {
      await fetchMovies(state.page + 1, searchTerm);
    };

    void loadMore();
  }, [fetchMovies, isLoadingMore, searchTerm, state.page]);

  return { state, loading, error, searchTerm, setSearchTerm, setIsLoadingMore };
}

export default useMovieFetch;
