import initialMovies from "./data/movies.json";
import MovieList from "./components/MovieList.tsx";
import {useState} from "react";
import type {Movie} from "./types/movie.ts";

function App() {
   const [movies, setMovies] = useState<Movie[]>(initialMovies);
    const toggleWatched = (id: number) => {
        setMovies(
            movies.map((movie) =>
                movie.id === id ? { ...movie, watched: !movie.watched } : movie
            )
        );
    };
    return (
        <>
            <h1 className="text-center font-bold text-3xl text-blue-600">My Watchlist</h1>
            <p className="text-center text-gray-500 mt-2">I have {movies.length} movies</p>
            <MovieList movies={movies} onToggle={toggleWatched} />
        </>
    );
}

export default App;