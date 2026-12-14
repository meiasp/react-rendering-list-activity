import "./ListItem.css";

function ListItem({ movies }) {
  return (
    <ul>
      {movies.map((movie) => (
        <li key={movie.title} className="card">
          <img className="poster" src={movie.poster} alt={movie.title} />

          <div className="info">
            <p>Title: {movie.title}</p>
            <p>Year: {movie.year}</p>
            <p>Runtime: {movie.runtime ? `${movie.runtime} Mins` : "N/A"}</p>
            <p>
              Genres:
              {movie.genres.map((g) => (
                <span key={g} className="tag">{g}</span>
              ))}
            </p>
            <p>IMDB Ratings: {movie.imdbRating ?? "N/A"}</p>
            <p>IMDB Votes: {movie.imdbVotes ?? "N/A"}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ListItem;