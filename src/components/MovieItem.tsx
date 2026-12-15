interface MovieItemProps {
    id: number; // ΝΕΟ
    title: string;
    year: number;
    genre: string;
    watched: boolean;
    onToggle: (id: number) => void; // ΝΕΟ
}

const MovieItem = ({ id, title, year, genre, watched, onToggle }: MovieItemProps) => {
    return (
        <div className="max-w-md mx-auto mt-4 p-4 border rounded-lg shadow">
            <h2 className="text-lg font-bold">{title}</h2>

            <p className="text-sm text-gray-500">
                {year} · {genre}
            </p>

            {/* ΝΕΟ: κουμπί αντί για <p> */}
            <button
                onClick={() => onToggle(id)}
                className={`mt-2 px-3 py-1 rounded text-white cursor-pointer ${
                    watched ? "bg-green-600" : "bg-orange-500"
                }`}
            >
                {watched ? "✔ Watched" : "Want to watch"}
            </button>
        </div>
    );
};

export default MovieItem;