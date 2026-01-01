export default function MovieTile({
  move,
  whatch,
  setChoosesFilm,
  ChoosesFilmID,
  moviesWhatshedList,
  setMoviesWhatshedList,
  handelChoosedFilem,
}) {
  function handelMove(id) {
    setChoosesFilm((curr) => (curr === id ? "" : id));
  }
  function handellerDeleteMove(id) {
    let moves = moviesWhatshedList.filter((move) => move.imdbID !== id);
    setMoviesWhatshedList([...moves]);
    handelChoosedFilem();
  }
  return (
    <>
      <div className="position-relative ">
        <div
          onClick={() => handelMove(move.imdbID)}
          className="move-tile card bg-dark text-light flex-row border-bottom-light  p-2 ps-3  align-items-center "
        >
          {/* <i class="fa-sharp fa-solid fa-user"></i> */}
          <div
            className="text-center "
            style={{ width: "12%", height: "inherit" }}
          >
            {" "}
            <img src={move.Poster} className="img-fluid " alt="lash" />
          </div>
          <div className="w-75 ms-3 align-self-center ">
            <h6 className="fs-4">{move.Title}</h6>
            {whatch ? (
              <p className="d-flex">
                <span className="me-5">⭐{move.imdbRating}</span>{" "}
                <span className="me-5">💫{move.UserRate} </span>{" "}
                <span>⏳{move.Runtime} </span>
              </p>
            ) : (
              <p>📅{move.Year}</p>
            )}
          </div>
        </div>

        {whatch && (
          <div className="position-absolute top-0 end-0 ">
            <button
              className="btn bg-danger text-center"
              onClick={() => handellerDeleteMove(move.imdbID)}
            >
              <i className="fa-solid fa-xmark "></i>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
