import movies from "./data/movies.json";
import MovieList from "./components/MovieList.tsx";

function App() {
    return (
        <>
            <h1 className="text-center font-bold text-3xl text-blue-600">My Watchlist</h1>
            <p className="text-center text-gray-500 mt-2">I have {movies.length} movies</p>
            <MovieList movies={movies} />
        </>
    );
}

export default App;