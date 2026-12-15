interface MovieItemProps {
    title: string;
    year: number;
    genre: string;
    watched: boolean;
}

const MovieItem = ({ title, year, genre, watched }: MovieItemProps) => {
    return (
        <div className="max-w-md mx-auto mt-4 p-4 border rounded-lg shadow">
            <h2 className="text-lg font-bold">{title}</h2>

            <p className="text-sm text-gray-500">
                {year} · {genre}
            </p>

            <p className={watched ? "mt-2 text-green-600" : "mt-2 text-orange-500"}>
                {watched ? "✔ Watched" : "Want to watch"}
            </p>
        </div>
    );
};

export default MovieItem;