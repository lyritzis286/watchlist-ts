import { useState, useEffect } from "react";
import initialMovies from "../data/movies.json";
import type { Movie, Filter } from "../types/movie";

const STORAGE_KEY = "watchlist-movies";

export function useMovies() {
    const [movies, setMovies] = useState<Movie[]>(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : initialMovies;
    });

    const [filter, setFilter] = useState<Filter>("all");

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    }, [movies]);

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

    const deleteMovie = (id: number) => {
        setMovies(movies.filter((movie) => movie.id !== id));
    };

    const visibleMovies = movies.filter((movie) => {
        if (filter === "watched") return movie.watched;
        if (filter === "toWatch") return !movie.watched;
        return true;
    });

    return { movies, visibleMovies, filter, setFilter, toggleWatched, addMovie, deleteMovie };
}