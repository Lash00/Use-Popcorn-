import { useEffect, useState } from "react";
import Stars from "./Stars";
import { useKeyPress } from "./custom/useKey";

export default function Details({
  move,
  setMoviesWhatshedList,
  moviesWhatshedList,
  handelChoosedFilem,
}) {
  let [userRate, setUserRate] = useState();
  let [watched, setWatched] = useState();
  let currentMove = moviesWhatshedList.find((m) => m.imdbID === move.imdbID);
  // useEffect(() => {
  //   const keyPress = (e) => {
  //     if (e.code === "Escape") {
  //       handelChoosedFilem();
  //       console.log("Closed By Key");
  //     }
  //   };
  //   document.addEventListener("keydown", keyPress);
  //   return function () {
  //     document.removeEventListener("keydown", keyPress);
  //   };
  // }, [handelChoosedFilem]);
  useKeyPress("Escape", handelChoosedFilem);
  useEffect(
    function title() {
      if (move.Title) document.title = `MOVE : ${move.Title}`;
      else return;
      //clean up function
      return function () {
        document.title = `Use Popcorn 🍿`;
        console.log(`Clean up with the move : ${move.Title}`);
      };
    },
    [move],
  );
  useEffect(() => {
    const currentMove = moviesWhatshedList.find(
      (m) => m.imdbID === move.imdbID,
    );
    if (currentMove) {
      setUserRate(currentMove.UserRate);
      setWatched(true);
    } else {
      setUserRate(0);
      setWatched(false);
    }
  }, [move, moviesWhatshedList]);

  function handellerMovieSeter(whatchedmove) {
    let alreadyExesist = moviesWhatshedList.filter(
      (move) => move.imdbID === whatchedmove.imdbID,
    );
    console.log(alreadyExesist);
    if (alreadyExesist.length !== 0) {
      let moves = moviesWhatshedList.filter(
        (move) => move.imdbID !== whatchedmove.imdbID,
      );
      setWatched(false);
      setMoviesWhatshedList([...moves]);
      handelChoosedFilem();
    } else {
      let addedMove = {
        ...whatchedmove,
        UserRate: userRate,
        Whatched: true,
      };
      setWatched(true);
      setMoviesWhatshedList([...moviesWhatshedList, addedMove]);
      handelChoosedFilem();
    }

    // console.log(moviesWhatshedList);
  }
  return (
    <>
      <header>
        {" "}
        <div
          className="d-flex flex-wrap shadow "
          style={{
            backgroundColor: "#262c32",
            maxHeight: "max-content",
            minHeight: "20vh",
          }}
        >
          <div className="poster-container">
            <img
              src={move.Poster}
              alt="error"
              className="img-fluid"
              style={{ height: "100%" }}
            />
          </div>
          <div className="detailed text-light text-start">
            <h3>{move.Title}</h3>
            <p className="mb-0 mt-2">
              <span className="mx-1">{move.Released}</span>{" "}
              <span className="fs-3 ">.</span>
              <span className="mx-1">{move.Runtime} ⌛</span>
            </p>
            {/* types*/}
            <p className="mb-0 mt-2">Genre : {move.Genre}</p>
            <p className="mb-1 mt-2">
              <span className="text-warning">Rating : </span>
              {move.imdbRating}{" "}
              <i className="fa-solid fa-star text-warning"></i>
              IMDB Rating
            </p>
            <p className="text-light">
              Writer : <span className="text-danger"> {move.Writer}</span>
            </p>
            <p className="text-light">
              Actors : <span className="text-danger"> {move.Actors}</span>
            </p>
            <p className="text-light">
              Country : <span className="text-danger"> {move.Country}</span>
            </p>
          </div>
        </div>
      </header>
      <section>
        {" "}
        <div
          style={{ backgroundColor: "#262c32" }}
          className="mt-4 mx-auto w-75 p-4 border-15 text-center"
        >
          {!watched ? (
            <Stars
              maxLength={10}
              userRate={userRate}
              setUserRate={setUserRate}
              // defultRating={defultRating}
            />
          ) : (
            <p className="text-light m-0">
              U Have rated This Move As{" "}
              <span className="text-warning">{currentMove?.UserRate}</span>⭐
            </p>
          )}
          <br />
          {userRate > 0 && (
            <button
              className="btn rounded-pill px-4 py-2 w-75 bg-perbil mt-2 border-15 text-light "
              onClick={() => handellerMovieSeter(move)}
            >
              {!watched ? (
                <p className="m-0">
                  <i className="fa-solid fa-heart-circle-plus text-danger"></i>{" "}
                  Add To The List
                </p>
              ) : (
                <p className="m-0">
                  {" "}
                  <i className="fa-solid fa-xmark text-danger"></i> Remove From
                  List
                </p>
              )}
            </button>
          )}
        </div>
        <div className="mt-1 mx-auto w-75 p-4 border-15 text-light">
          <p>{move.Plot}</p>
          <p>Directed by : {move.Director} </p>
        </div>
      </section>
    </>
  );
}
