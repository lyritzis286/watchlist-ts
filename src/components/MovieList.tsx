import type { Movie } from "../types/movie";
import MovieItem from "./MovieItem";

interface MovieListProps {
    movies: Movie[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
}

const MovieList = ({ movies, onToggle, onDelete }: MovieListProps) => {
    return (
        <div className="mt-6">
            {movies.map((movie) => (
                <MovieItem
                    key={movie.id}
                    id={movie.id}
                    title={movie.title}
                    year={movie.year}
                    genre={movie.genre}
                    watched={movie.watched}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
};

export default MovieList;