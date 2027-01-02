import { act, renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it, vi } from "vitest";
import { server } from "../test/server";
import {
  mockMovie,
  mockMoviesPage1,
  mockMoviesPage2,
  BASE,
} from "../test/handlers";
import { getPersistedState, TTL_MS } from "../helpers";
import type { MoviePropTypes } from "../Global.props";
import type { MoviesState } from "./props";
import useMovieFetch from "./useMovieFetch";

const fetcher = vi.fn((page: number, _searchTerm: string) =>
  Promise.resolve(page === 1 ? mockMoviesPage1 : mockMoviesPage2),
);

describe("useMovieFetch (list hook)", () => {
  it("fetches page 1 on mount and sets loading states correctly", async () => {
    const { result } = renderHook(() => useMovieFetch(fetcher, "home"));

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe(false);
    expect(result.current.state.results).toHaveLength(2);
    expect(result.current.state.page).toBe(1);
  });

  it("sets error state when the fetcher throws", async () => {
    const errorFetcher = vi.fn(() => Promise.reject(new Error("API down")));
    const { result } = renderHook(() => useMovieFetch(errorFetcher, "home"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe(true);
    expect(result.current.state.results).toHaveLength(0);
  });

  describe.each([
    { list: "unsorted", sortByDate: false },
    { list: "date-sorted", sortByDate: true },
  ])("when a reply has no movie list ($list)", ({ sortByDate }) => {
    const errorBody = { success: false, status_code: 25 };
    const noListError = expect.objectContaining({
      message: expect.stringContaining("No movie list") as string,
    }) as Error;

    it("sets and logs an error for the first page", async () => {
      const consoleError = vi
        .spyOn(console, "error")
        .mockImplementation(() => undefined);
      const badFetcher = () =>
        Promise.resolve(errorBody as unknown as MoviesState);
      const { result } = renderHook(() =>
        useMovieFetch(badFetcher, "home", sortByDate),
      );

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.error).toBe(true);
      expect(result.current.state.results).toEqual([]);
      expect(localStorage.getItem("homeState")).toBeNull();
      expect(consoleError).toHaveBeenCalledWith(
        "Failed to fetch movies:",
        noListError,
      );
    });

    it("sets and logs an error for Load More", async () => {
      const consoleError = vi
        .spyOn(console, "error")
        .mockImplementation(() => undefined);
      const badPage2Fetcher = (page: number) =>
        Promise.resolve(
          page === 1 ? mockMoviesPage1 : (errorBody as unknown as MoviesState),
        );
      const { result } = renderHook(() =>
        useMovieFetch(badPage2Fetcher, "home", sortByDate),
      );
      await waitFor(() => {
        expect(result.current.state.page).toBe(1);
      });

      act(() => {
        result.current.setIsLoadingMore(true);
      });
      await waitFor(() => {
        expect(result.current.error).toBe(true);
      });

      expect(result.current.loading).toBe(false);
      expect(result.current.state.results).toHaveLength(2);
      expect(consoleError).toHaveBeenCalledWith(
        "Failed to fetch movies:",
        noListError,
      );
    });
  });

  it("appends results when loading more (page > 1)", async () => {
    const { result } = renderHook(() => useMovieFetch(fetcher, "home"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.setIsLoadingMore(true);
    });

    await waitFor(() => {
      expect(result.current.state.results).toHaveLength(4);
    });

    expect(result.current.state.page).toBe(2);
    expect(result.current.state.results[0]?.title).toBe("Movie A");
    expect(result.current.state.results[2]?.title).toBe("Movie C");
  });

  it("skips movies on the next page that are already listed", async () => {
    const overlappingFetcher = vi.fn((page: number) =>
      Promise.resolve(
        page === 1
          ? mockMoviesPage1
          : {
              ...mockMoviesPage2,
              results: [...mockMoviesPage1.results, ...mockMoviesPage2.results],
            },
      ),
    );
    const { result } = renderHook(() =>
      useMovieFetch(overlappingFetcher, "home"),
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.setIsLoadingMore(true);
    });

    await waitFor(() => {
      expect(result.current.state.page).toBe(2);
    });

    expect(result.current.state.results.map((r) => r.id)).toEqual([1, 2, 3, 4]);
  });

  it("resets results and refetches when search term changes", async () => {
    const { result } = renderHook(() => useMovieFetch(fetcher, "home"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.setSearchTerm("batman");
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(fetcher).toHaveBeenCalledWith(1, "batman");
  });

  it("sorts results by release_date descending when sortByDate is true", async () => {
    const newerMovie: MoviePropTypes = {
      ...mockMovie,
      id: 1,
      title: "Movie A",
      release_date: "2024-01-01",
    };
    const olderMovie: MoviePropTypes = {
      ...mockMovie,
      id: 2,
      title: "Movie B",
      release_date: "2023-06-15",
    };
    const unsortedFetcher = vi.fn((): Promise<MoviesState> =>
      Promise.resolve({
        page: 1,
        results: [olderMovie, newerMovie],
        total_pages: 1,
        total_results: 2,
      }),
    );

    const { result } = renderHook(() =>
      useMovieFetch(unsortedFetcher, "home", true),
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    const dates = result.current.state.results.map((r) => r.release_date);
    expect(dates[0]).toBe("2024-01-01");
    expect(dates[1]).toBe("2023-06-15");
  });

  it("sorts movies with invalid release_date to the end when sortByDate is true", async () => {
    const validMovie: MoviePropTypes = {
      ...mockMovie,
      id: 1,
      title: "Valid Date Movie",
      release_date: "2024-01-01",
    };
    const invalidMovie: MoviePropTypes = {
      ...mockMovie,
      id: 2,
      title: "Invalid Date Movie",
      release_date: "not-a-date",
    };
    const badDateFetcher = vi.fn((): Promise<MoviesState> =>
      Promise.resolve({
        page: 1,
        results: [invalidMovie, validMovie],
        total_pages: 1,
        total_results: 2,
      }),
    );

    const { result } = renderHook(() =>
      useMovieFetch(badDateFetcher, "home", true),
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    const titles = result.current.state.results.map((r) => r.title);
    // Valid date sorts before invalid date (isNaN → -Infinity)
    expect(titles[0]).toBe("Valid Date Movie");
    expect(titles[1]).toBe("Invalid Date Movie");
  });

  it("loads from cache and skips the fetcher", async () => {
    const cached = { ...mockMoviesPage1 };
    localStorage.setItem(
      "homeState",
      JSON.stringify({ data: cached, timestamp: Date.now() }),
    );

    const spy = vi.fn(() => Promise.resolve(mockMoviesPage1));
    const { result } = renderHook(() => useMovieFetch(spy, "home"));

    await waitFor(() => {
      expect(result.current.state.results).toHaveLength(2);
    });

    expect(spy).not.toHaveBeenCalled();
  });

  it("uses MSW-intercepted fetch when the api object is the fetcher", async () => {
    server.use(
      http.get(`${BASE}/api/movies`, () => {
        return HttpResponse.json(mockMoviesPage1);
      }),
    );

    const apiFetcher = (_page: number, searchTerm: string) =>
      fetch(
        `${BASE}/api/movies?searchTerm=${searchTerm}&page=${String(_page)}`,
      ).then((r) => r.json() as Promise<typeof mockMoviesPage1>);

    const { result } = renderHook(() => useMovieFetch(apiFetcher, "home"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.state.results).toHaveLength(2);
  });

  it("re-fetches when the cache entry has expired", async () => {
    const expiredTimestamp = Date.now() - TTL_MS - 1000;
    localStorage.setItem(
      "homeState",
      JSON.stringify({ data: mockMoviesPage1, timestamp: expiredTimestamp }),
    );

    let fetchCalled = false;
    server.use(
      http.get(`${BASE}/api/movies`, () => {
        fetchCalled = true;
        return HttpResponse.json(mockMoviesPage1);
      }),
    );

    const apiFetcher = (page: number, searchTerm: string) =>
      fetch(
        `${BASE}/api/movies?searchTerm=${searchTerm}&page=${String(page)}`,
      ).then((r) => r.json() as Promise<typeof mockMoviesPage1>);

    const { result } = renderHook(() => useMovieFetch(apiFetcher, "home"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(fetchCalled).toBe(true);
  });

  it("calls pruneSearchCache when a search term is set", async () => {
    // Populate 31 search cache entries to exceed the limit
    for (let i = 0; i < 31; i++) {
      localStorage.setItem(
        `homeSearch_query${String(i)}`,
        JSON.stringify({ data: mockMoviesPage1, timestamp: Date.now() }),
      );
    }

    const { result } = renderHook(() => useMovieFetch(fetcher, "home"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    act(() => {
      result.current.setSearchTerm("batman");
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    // After pruning, only 30 search entries should remain
    const remaining = Object.keys(localStorage).filter((k) =>
      k.startsWith("homeSearch_"),
    );
    expect(remaining.length).toBeLessThanOrEqual(30);
  });
});

/** Movies whose single result is named after the request it answers. */
function moviesFor(title: string, page = 1): MoviesState {
  return {
    page,
    results: [{ ...mockMovie, id: page, title }],
    total_pages: 3,
    total_results: 3,
  };
}

/** A fetcher whose responses arrive only when the test sends them. */
function createManualFetcher() {
  const pending = new Map<
    string,
    { resolve: (movies: MoviesState) => void; reject: (err: Error) => void }
  >();
  const key = (page: number, term: string) => `${term}:${String(page)}`;

  const take = (page: number, term: string) => {
    const request = pending.get(key(page, term));
    if (!request) throw new Error(`No request for ${key(page, term)}`);
    return request;
  };

  return {
    fetcher: vi.fn(
      (page: number, term: string) =>
        new Promise<MoviesState>((resolve, reject) => {
          pending.set(key(page, term), { resolve, reject });
        }),
    ),
    respond: (page: number, term: string, title: string) =>
      act(async () => {
        take(page, term).resolve(moviesFor(title, page));
        await Promise.resolve();
      }),
    fail: (page: number, term: string) =>
      act(async () => {
        take(page, term).reject(new Error("API down"));
        await Promise.resolve();
      }),
  };
}

const cachedTitles = (key: string) =>
  getPersistedState<MoviesState>(key)?.results.map((movie) => movie.title);

describe("useMovieFetch (late responses)", () => {
  async function renderLoadedHome() {
    const manual = createManualFetcher();
    const { result } = renderHook(() => useMovieFetch(manual.fetcher, "home"));
    await manual.respond(1, "", "Home");

    const titles = () => result.current.state.results.map((m) => m.title);
    const search = (term: string) => {
      act(() => {
        result.current.setSearchTerm(term);
      });
    };
    const loadMore = () => {
      act(() => {
        result.current.setIsLoadingMore(true);
      });
    };

    expect(titles()).toEqual(["Home"]);
    return { ...manual, result, titles, search, loadMore };
  }

  it("ignores a slow search that was cleared before it responded", async () => {
    const { result, titles, search, respond } = await renderLoadedHome();

    search("slow");
    expect(result.current.loading).toBe(true);
    search("");
    expect(result.current.loading).toBe(false);
    await respond(1, "slow", "Slow");

    expect(titles()).toEqual(["Home"]);
    expect(result.current.loading).toBe(false);
    expect(cachedTitles("homeState")).toEqual(["Home"]);
    expect(cachedTitles("homeSearch_slow")).toBeUndefined();
  });

  it("ignores search A when it responds after search B", async () => {
    const { result, titles, search, respond } = await renderLoadedHome();

    search("a");
    search("b");
    await respond(1, "b", "B");
    await respond(1, "a", "A");

    expect(titles()).toEqual(["B"]);
    expect(result.current.loading).toBe(false);
    expect(cachedTitles("homeSearch_b")).toEqual(["B"]);
    expect(cachedTitles("homeSearch_a")).toBeUndefined();
  });

  it("keeps loading when search A responds before search B", async () => {
    const { result, titles, search, respond } = await renderLoadedHome();

    search("a");
    search("b");
    await respond(1, "a", "A");

    expect(titles()).toEqual([]);
    expect(result.current.loading).toBe(true);

    await respond(1, "b", "B");
    expect(titles()).toEqual(["B"]);
    expect(result.current.loading).toBe(false);
  });

  it("drops a pending Load More when the search term changes", async () => {
    const { fetcher, titles, search, loadMore, respond } =
      await renderLoadedHome();

    loadMore();
    search("batman");
    expect(fetcher).not.toHaveBeenCalledWith(2, "batman");

    await respond(1, "batman", "Batman");
    await respond(2, "", "Home page 2");
    expect(titles()).toEqual(["Batman"]);
    expect(cachedTitles("homeSearch_batman")).toEqual(["Batman"]);

    // Load More still works for the new search.
    loadMore();
    await respond(2, "batman", "Batman page 2");
    expect(titles()).toEqual(["Batman", "Batman page 2"]);
  });

  it("ignores a Load More click made just before a new search renders", async () => {
    const { fetcher, result, titles, respond } = await renderLoadedHome();

    act(() => {
      result.current.setSearchTerm("batman");
      result.current.setIsLoadingMore(true);
    });
    expect(fetcher).not.toHaveBeenCalledWith(2, "batman");

    await respond(1, "batman", "Batman");
    expect(titles()).toEqual(["Batman"]);
    expect(result.current.loading).toBe(false);
  });

  it("does not cache a response that arrives after leaving the page", async () => {
    const older = createManualFetcher();
    const newer = createManualFetcher();

    renderHook(() => useMovieFetch(older.fetcher, "home")).unmount();
    renderHook(() => useMovieFetch(newer.fetcher, "home"));
    await newer.respond(1, "", "Newer");
    await older.respond(1, "", "Older");

    expect(cachedTitles("homeState")).toEqual(["Newer"]);
  });

  it("ignores a late failure from an abandoned search", async () => {
    const { result, titles, search, fail } = await renderLoadedHome();

    search("slow");
    search("");
    await fail(1, "slow");

    expect(result.current.error).toBe(false);
    expect(titles()).toEqual(["Home"]);
  });

  it("clears a search error when the next list comes from the cache", async () => {
    const { result, titles, search, fail } = await renderLoadedHome();

    search("broken");
    await fail(1, "broken");
    expect(result.current.error).toBe(true);

    search("");
    expect(result.current.error).toBe(false);
    expect(titles()).toEqual(["Home"]);
  });

  it("does not cache the previous list under a search that fails", async () => {
    const { result, search, fail } = await renderLoadedHome();

    search("broken");
    await fail(1, "broken");

    expect(result.current.error).toBe(true);
    expect(cachedTitles("homeSearch_broken")).toBeUndefined();
  });
});
