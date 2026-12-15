import { useMovies } from "./hooks/useMovies";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";

function App() {
    const { movies, visibleMovies, filter, setFilter, toggleWatched, addMovie, deleteMovie } = useMovies();

    return (
        <>
            <h1 className="text-center font-bold text-3xl text-blue-600">My Watchlist</h1>
            <p className="text-center text-gray-500 mt-2">I have {movies.length} movies</p>
            <AddMovieForm onAdd={addMovie} />
            <FilterBar current={filter} onChange={setFilter} />
            <MovieList movies={visibleMovies} onToggle={toggleWatched} onDelete={deleteMovie} />
        </>
    );
}

export default App;