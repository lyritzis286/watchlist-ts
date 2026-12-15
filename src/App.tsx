import { useState } from "react";
import initialMovies from "./data/movies.json";
import type { Movie } from "./types/movie";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm"; // ΝΕΟ

function App() {
    const [movies, setMovies] = useState<Movie[]>(initialMovies);

    const toggleWatched = (id: number) => {
        setMovies(
            movies.map((movie) =>
                movie.id === id ? { ...movie, watched: !movie.watched } : movie
            )
        );
    };

    // ΝΕΟ
    const addMovie = (title: string, year: number, genre: string) => {
        const newMovie: Movie = {
            id: Date.now(),
            title,
            year,
            genre,
            watched: false,
        };
        setMovies([...movies, newMovie]);
    };

    return (
        <>
            <h1 className="text-center font-bold text-3xl text-blue-600">My Watchlist</h1>
            <p className="text-center text-gray-500 mt-2">I have {movies.length} movies</p>
            <AddMovieForm onAdd={addMovie} /> {/* ΝΕΟ */}
            <MovieList movies={movies} onToggle={toggleWatched} />
        </>
    );
}

export default App;