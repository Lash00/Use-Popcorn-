import { useState } from "react";

export default function MoviesContainer({
  setChoosesFilm,
  chooseFilm,
  children,
  minHight = "60vh",
}) {
  let [show, setShow] = useState(true);
  function hundelerSetShow() {
    setShow((s) => !s);
  }
  let containerStyle = {
    minHeight: minHight,
    maxHeight: "max-content",
  };
  function handellerBackToWatchedList() {
    setChoosesFilm("");
    // document.title = `Use Popcorn 🍿`;
  }

  return (
    <div
      className=" movies-container ms-4  position-relative "
      style={containerStyle}
    >
      {chooseFilm && (
        <button
          className="position-absolute right-0 return "
          onClick={() => handellerBackToWatchedList()}
        >
          {`←`}
        </button>
      )}
      <button
        className="position-absolute right-0 close "
        onClick={hundelerSetShow}
      >
        {show ? "-" : "+"}
      </button>

      {show && children}
    </div>
  );
}
