import type { Filter } from "../types/movie";

interface FilterBarProps {
    current: Filter;
    onChange: (filter: Filter) => void;
}

const FILTERS: { value: Filter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "watched", label: "Watched" },
    { value: "toWatch", label: "Want to watch" },
];

const FilterBar = ({ current, onChange }: FilterBarProps) => {
    return (
        <div className="flex justify-center space-x-2 mt-6">
            {FILTERS.map((f) => (
                <button
                    key={f.value}
                    onClick={() => onChange(f.value)}
                    className={`px-3 py-1 rounded border cursor-pointer ${
                        current === f.value ? "bg-blue-600 text-white" : "bg-white text-gray-700"
                    }`}
                >
                    {f.label}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;