import { useState, type SyntheticEvent } from "react";

interface AddMovieFormProps {
    onAdd: (title: string, year: number, genre: string) => void;
}

const INPUT_CLASS =
    "border-b border-zinc-800 bg-transparent px-1 py-2 text-sm placeholder:text-zinc-600 focus:border-zinc-400 focus:outline-none transition-colors";

const AddMovieForm = ({ onAdd }: AddMovieFormProps) => {
    const [title, setTitle] = useState("");
    const [year, setYear] = useState("");
    const [genre, setGenre] = useState("");

    const handleSubmit = (e: SyntheticEvent) => {
        e.preventDefault();

        if (title.trim() === "") return;

        onAdd(title.trim(), Number(year), genre.trim());

        setTitle("");
        setYear("");
        setGenre("");
    };

    return (
        <form onSubmit={handleSubmit} className="mt-10 flex gap-3">
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
                className={`flex-1 ${INPUT_CLASS}`}
            />
            <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="Year"
                className={`w-20 ${INPUT_CLASS}`}
            />
            <input
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                placeholder="Genre"
                className={`w-28 ${INPUT_CLASS}`}
            />
            <button
                type="submit"
                className="rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:border-zinc-400 hover:text-zinc-100 transition-colors cursor-pointer"
            >
                Add
            </button>
        </form>
    );
};

export default AddMovieForm;