import { useState, useEffect } from "react";
const Key = "ea5a53de";
export function useMovies(query) {
  let [moviesList, setMoveList] = useState([]);
  let [loaded, setLoaded] = useState(false);
  let [err, setErr] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    async function featch(Key) {
      try {
        setErr("");
        setLoaded(false);
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${Key}&s=${query}`,
          { signal: controller.signal },
        );
        if (!res.ok) {
          throw new Error("Please need an internet Connection");
        }
        const data = await res.json();
        console.log(data);
        if (data.Response === "False") {
          throw new Error(data.Error);
        }
        setMoveList(data.Search);
        setLoaded(true);
        // setErr("");
      } catch (e) {
        if (e.name !== "AbortError") setErr(e.message);
      }
    }
    if (query.length < 3) {
      setMoveList([]);
      setErr("");
      setLoaded(true);
      return;
    }
    // handelChoosedFilem();
    // if (callBackFunction) callBackFunction();  its === callBackFunction?.() optional chaining
    // callBackFunction?.();
    featch(Key);
    return function () {
      controller.abort();
    };
  }, [query]);
  return { err, loaded, moviesList };
}
