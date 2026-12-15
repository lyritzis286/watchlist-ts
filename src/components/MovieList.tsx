import type {Movie} from "../types/movie";
import MovieItem from "./MovieItem";

interface MovieListProps {
    movies: Movie[];
}

const MovieList = ({movies}: MovieListProps) => {
    return (
        <>
            <div className="mt-6">
                {movies.map((movie) => (
                    <MovieItem
                        key={movie.id}
                        title={movie.title}
                        year={movie.year}
                        genre={movie.genre}
                        watched={movie.watched}
                    />
                ))}
            </div>
        </>
    )
}
export default MovieList;