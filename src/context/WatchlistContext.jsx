
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

const WatchlistContext = createContext();

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem("watchlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [ratings, setRatings] = useState(() => {
    const saved = localStorage.getItem("ratings");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem("ratings", JSON.stringify(ratings));
  }, [ratings]);

  const add = (show) => {
    setWatchlist((prev) =>
      prev.some((item) => item.id === show.id)
        ? prev
        : [...prev, show]
    );
  };

  const remove = (id) => {
    setWatchlist((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const isInWatchlist = (id) =>
    watchlist.some((item) => item.id === id);

  const rateShow = (id, rating) => {
    setRatings((prev) => ({
      ...prev,
      [id]: rating,
    }));
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        add,
        remove,
        isInWatchlist,
        ratings,
        rateShow,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}
