// import { useEffect, useRef } from "react";
import { useRef } from "react";
import { useKeyPress } from "./custom/useKey";
export default function Header({ numOfResult, query, setQuery }) {
  const inputEl = useRef(null);
  // const inputEl = useRef(null);
  // useEffect(() => {
  //   function Enter(e) {
  //     if (document.activeElement === inputEl.current) return;
  //     if (e.code === "Enter") {
  //       inputEl.current.focus();
  //       setQuery("");
  //     }
  //   }
  //   document.addEventListener("keydown", Enter);
  //   return function () {
  //     document.removeEventListener("keydown", Enter);
  //   };
  // }, [setQuery]);
  function hadellSearchEnterKey() {
    if (document.activeElement === inputEl.current) return;
    inputEl.current.focus();
    setQuery("");
  }
  useKeyPress("Enter", hadellSearchEnterKey);

  return (
    <header>
      <nav className="d-flex jus justify-content-between p-3 rounded-3  mt-3 mx-2 text-light flex-wrap">
        <h4 className="w-25">🍿usePopcorn</h4>{" "}
        <form
          action=""
          className="w-50 text-center"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="search"
            className="w-50"
            placeholder="Search movies . . ."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            ref={inputEl}
          />
        </form>
        <h4 className="w-25 text-end">Found {numOfResult} result</h4>
      </nav>
    </header>
  );
}
