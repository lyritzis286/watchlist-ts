# Watchlist
A small React + TypeScript app for keeping a list of movies to watch: add, delete, mark as seen, and filter.
Hooks: `useState` for the movie list, the active filter and the form fields, and `useEffect` to save the list to `localStorage`.
All the logic lives in a custom hook (`useMovies`), and the initial data comes from `src/data/movies.json`, with no backend.
Run: `npm install`, then `npm run dev`.
