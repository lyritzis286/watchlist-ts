import movies from "./data/movies.json";
import MovieItem from "./components/MovieItem.tsx";

function App() {
    return (
        <>
            <h1 className="text-center font-bold text-3xl text-blue-600">My Watchlist</h1>
            <p className="text-center text-gray-500 mt-2">I have {movies.length} movies</p>
            <MovieItem title={movies[0].title}
                       year={movies[0].year}
                       genre={movies[0].genre}
                       watched={movies[0].watched}/>
        </>
    );
}

export default App;