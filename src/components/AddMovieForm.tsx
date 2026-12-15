import {useState, type SyntheticEvent} from "react";

interface AddMovieFormProps {
    onAdd: (title: string, year: number, genre: string) => void;
}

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
        <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-6 flex gap-2">
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
                className="border rounded px-2 py-1 flex-1"
            />
            <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="Year"
                className="border rounded px-2 py-1 w-20"
            />
            <input
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                placeholder="Genre"
                className="border rounded px-2 py-1 w-24"
            />
            <button type="submit" className="bg-blue-600 text-white px-4 rounded cursor-pointer">
                Add
            </button>
        </form>
    );
};

export default AddMovieForm;