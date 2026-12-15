import { useState } from "react";
import initialMovies from "../data/movies.json";
import type { Movie, Filter } from "../types/movie";

export function useMovies() {
    const [movies, setMovies] = useState<Movie[]>(initialMovies);
    const [filter, setFilter] = useState<Filter>("all");

    const toggleWatched = (id: number) => {
        setMovies(
            movies.map((movie) =>
                movie.id === id ? { ...movie, watched: !movie.watched } : movie
            )
        );
    };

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

    const visibleMovies = movies.filter((movie) => {
        if (filter === "watched") return movie.watched;
        if (filter === "toWatch") return !movie.watched;
        return true;
    });

    return { movies, visibleMovies, filter, setFilter, toggleWatched, addMovie };
}