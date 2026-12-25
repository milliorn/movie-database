import { useEffect, useState } from "react";
import { api } from "../API";
import {
  getPersistedState,
  isValidMovieId,
  setPersistedState,
} from "../helpers";
import type { MovieState } from "./props";

/**
 * Custom hook for fetching movie data.
 *
 * @param movieId - The ID of the movie to fetch. A non-numeric ID is never
 * sent to the API or used as a cache key; the hook just reports no movie.
 * @returns An object containing the movie state, loading status, and error status.
 */
function useMovieFetch(movieId: string): {
  state: MovieState | null;
  loading: boolean;
  error: boolean;
} {
  const [state, setState] = useState<MovieState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const isValid = isValidMovieId(movieId);

  useEffect(() => {
    if (!isValid) return;

    // Set once movieId changes, so a late response can't replace the new movie.
    let isStale = false;

    const fetchMovie = async () => {
      const sessionState = getPersistedState<MovieState>(movieId);

      if (sessionState) {
        setState(sessionState);
        setError(false);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(false);

        const [movie, credits] = await Promise.all([
          api.fetchMovie(movieId),
          api.fetchCredits(movieId),
        ]);
        const directors = credits.crew.filter(
          (member) => member.job === "Director",
        );

        const nextState: MovieState = {
          ...movie,
          actors: credits.cast,
          directors,
        };
        // A late response is still worth caching, unless a newer request for the
        // same movie has already saved its own.
        if (!isStale || !getPersistedState(movieId)) {
          setPersistedState(movieId, nextState);
        }
        if (isStale) return;
        setState(nextState);

        setLoading(false);
      } catch (_err) {
        if (isStale) return;
        setError(true);
        setLoading(false);
      }
    };

    void fetchMovie();

    return () => {
      isStale = true;
    };
  }, [isValid, movieId]);

  if (!isValid) return { state: null, loading: false, error: false };

  return { state, loading, error };
}

export default useMovieFetch;
