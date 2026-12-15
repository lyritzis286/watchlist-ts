interface MovieItemProps {
    id: number;
    title: string;
    year: number;
    genre: string;
    watched: boolean;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
}

const MovieItem = ({ id, title, year, genre, watched, onToggle, onDelete }: MovieItemProps) => {
    return (
        <div className="max-w-md mx-auto mt-4 p-4 border rounded-lg shadow">
            <h2 className="text-lg font-bold">{title}</h2>

            <p className="text-sm text-gray-500">
                {year} · {genre}
            </p>

            <div className="flex justify-between mt-2">
                <button
                    onClick={() => onToggle(id)}
                    className={`px-3 py-1 rounded text-white cursor-pointer ${
                        watched ? "bg-green-600" : "bg-orange-500"
                    }`}
                >
                    {watched ? "✔ Watched" : "Want to watch"}
                </button>

                <button
                    onClick={() => onDelete(id)}
                    className="px-3 py-1 rounded text-red-600 border border-red-600 hover:bg-red-600 hover:text-white cursor-pointer"
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default MovieItem;