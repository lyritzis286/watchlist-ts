import type { Movie } from "../types/movie";
import MovieItem from "./MovieItem";

interface MovieListProps {
    movies: Movie[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
}

const MovieList = ({ movies, onToggle, onDelete }: MovieListProps) => {
    if (movies.length === 0) {
        return <p className="py-16 text-center text-sm text-zinc-600">Nothing here yet.</p>;
    }

    return (
        <ul className="divide-y divide-zinc-800/70">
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
        </ul>
    );
};

export default MovieList;