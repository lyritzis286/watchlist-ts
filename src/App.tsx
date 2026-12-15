import { useMovies } from "./hooks/useMovies";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import FilterBar from "./components/FilterBar";

function App() {
    const { movies, visibleMovies, filter, setFilter, toggleWatched, addMovie, deleteMovie } = useMovies();

    const seenCount = movies.filter((movie) => movie.watched).length;

    return (
        <main className="mx-auto max-w-2xl px-6 py-16">
            <header className="flex items-baseline justify-between border-b border-zinc-800 pb-6">
                <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">Watchlist</h1>
                <p className="text-sm text-zinc-500">
                    {seenCount} / {movies.length} seen
                </p>
            </header>

            <AddMovieForm onAdd={addMovie} />
            <FilterBar current={filter} onChange={setFilter} />
            <MovieList movies={visibleMovies} onToggle={toggleWatched} onDelete={deleteMovie} />
        </main>
    );
}

export default App;