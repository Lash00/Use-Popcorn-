import { useEffect, useState } from "react";
import Header from "./components/header";
import MoviesContainer from "./components/moviesContainer";
import MovieTile from "./components/MovieTile";
import Details from "./components/details";
import Lottie from "lottie-react";
import animationData from "./assets/Loading Animation.json";
import Ballpit from "./components/Ballpit";
import { useMovies } from "./components/custom/useMove";
import { useLocalStorageState } from "./components/custom/useLocalStorageState";
const Key = "ea5a53de";

function App() {
  let [moviesWhatshedList, setMoviesWhatshedList] = useLocalStorageState(
    [],
    "whatchedMoves",
  );
  // let [moviesWhatshedList, setMoviesWhatshedList] = useState(() => {
  //   return JSON.parse(localStorage.getItem("whatchedMoves"));
  // });
  let [query, setQuery] = useState("");
  let [choosedMoveloaded, setChoosedMoveloaded] = useState(false);
  let { err, loaded, moviesList } = useMovies(query);

  let [chooseErr, setChooseErr] = useState("");
  function handelChoosedFilem() {
    setChoosesFilmId("");
  }

  // useEffect(() => {
  //   const theWatchedMoves = JSON.parse(localStorage.getItem("whatchedMoves"));
  //   setMoviesWhatshedList([...theWatchedMoves]);
  // }, []);

  let [move, setMove] = useState("");
  let [ChoosesFilmID, setChoosesFilmId] = useState("");

  useEffect(() => {
    async function geMove(id) {
      try {
        setChoosedMoveloaded(false);
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${Key}&i=${ChoosesFilmID}`,
        );
        if (!res.ok) {
          throw new Error("Please need an internet Connection");
        }
        const data = await res.json();
        // console.log(data);
        setMove(data);
        setChoosedMoveloaded(true);
      } catch (e) {
        setChooseErr(e.message);
        setChoosedMoveloaded(true);
      }
    }
    geMove(ChoosesFilmID);
  }, [ChoosesFilmID]);

  return (
    <>
      <Header
        numOfResult={moviesList ? moviesList.length : 0}
        query={query}
        setQuery={setQuery}
      />
      <Main>
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 0,
            pointerEvents: "none",
          }}
        >
          <Ballpit
            count={200}
            gravity={0.7}
            friction={0.8}
            wallBounce={0.95}
            followCursor={true}
          />
        </div>
        <div className="row w-100" style={{ position: "relative", zIndex: 1 }}>
          <div className="col col-xl-6 col-lg-6 col-12">
            <MoviesContainer>
              {query === "" && (
                <p className="text-light text-center fs-2 ">
                  Search For Your Move Night 🎥🍿
                </p>
              )}
              {query.length <= 2 && query !== "" && (
                <p className="text-light text-center fs-2 ">
                  To Get Ur Move Enter 3 or More Characters 🧔‍♂️
                </p>
              )}
              {err !== "" ? (
                <p className="text-light text-center fs-3">⚠️ {err}</p>
              ) : loaded ? (
                moviesList.map((move, i) => (
                  <MovieTile
                    move={move}
                    whatch={false}
                    key={move.imdbID}
                    setChoosesFilm={setChoosesFilmId}
                  />
                ))
              ) : (
                <div style={{ textAlign: "center" }}>
                  <Lottie
                    animationData={animationData} // JSON animation data
                    loop={true} // Loop animation
                    autoplay={true} // Auto start animation
                    // style={{ height: 300, width: 300 }} // Size
                  />
                </div>
              )}
            </MoviesContainer>
          </div>
          <div className="col col-xl-6 col-lg-6 mt-xl-0 mt-lg-0 mt-3 col-12">
            <MoviesContainer
              chooseFilm={ChoosesFilmID}
              setChoosesFilm={setChoosesFilmId}
              minHight="60vh"
            >
              {ChoosesFilmID === "" ? (
                <>
                  <Summary moviesWhatshedList={moviesWhatshedList} />

                  {moviesWhatshedList.map((move) => (
                    <MovieTile
                      move={move}
                      whatch={true}
                      key={move.id}
                      setChoosesFilm={setChoosesFilmId}
                      setMoviesWhatshedList={setMoviesWhatshedList}
                      moviesWhatshedList={moviesWhatshedList}
                      handelChoosedFilem={handelChoosedFilem}
                    />
                  ))}
                </>
              ) : ChoosesFilmID !== "" && !choosedMoveloaded ? (
                <div style={{ textAlign: "center" }}>
                  <Lottie
                    animationData={animationData} // JSON animation data
                    loop={true} // Loop animation
                    autoplay={true} // Auto start animation
                    // style={{ height: 300, width: 300 }} // Size
                  />
                </div>
              ) : ChoosesFilmID !== "" && !choosedMoveloaded ? (
                <p>{chooseErr}</p>
              ) : (
                <Details
                  move={move}
                  setMoviesWhatshedList={setMoviesWhatshedList}
                  moviesWhatshedList={moviesWhatshedList}
                  key={move.imdbID}
                  handelChoosedFilem={handelChoosedFilem}
                />
              )}
            </MoviesContainer>
          </div>
          {/* //Component inspired by Kevin Levron:
          //https://x.com/soju22/status/1858925191671271801 import Ballpit from
          './Ballpit;' */}
        </div>
      </Main>
    </>
  );
}
function Main({ children }) {
  return <main className="d-flex mt-5   container-sm">{children}</main>;
}

function Summary({ moviesWhatshedList }) {
  let avg_moveRating =
    moviesWhatshedList.reduce(
      (sum, move) => sum + parseInt(move.imdbRating),
      0,
    ) / moviesWhatshedList.length;
  let avg_userating =
    moviesWhatshedList.reduce((sum, move) => sum + parseInt(move.UserRate), 0) /
    moviesWhatshedList.length;
  let avg_time =
    moviesWhatshedList.reduce((sum, move) => sum + parseInt(move.Runtime), 0) /
    moviesWhatshedList.length;

  return (
    <div className="card bg-dark text-light flex-row mb-3 whatched-list  p-2 ps-3  align-items-center">
      <div className="w-75 ms-3 align-self-center ">
        <h6 className="fs-4">MOVIES YOU WATCHED </h6>

        <p className="justify-content-between d-flex">
          <span className="me-2">🎦{moviesWhatshedList.length} movies</span>
          <span className="me-2">
            ⭐{moviesWhatshedList.length > 0 ? Math.round(avg_moveRating) : 0}
          </span>
          <span className="me-2">
            💫
            {moviesWhatshedList.length > 0 ? Math.round(avg_userating) : 0}{" "}
          </span>
          <span>
            ⏳{moviesWhatshedList.length > 0 ? Math.round(avg_time) : 0} min
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;
