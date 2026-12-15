import type { Filter } from "../types/movie";

interface FilterBarProps {
    current: Filter;
    onChange: (filter: Filter) => void;
}

const FILTERS: { value: Filter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "toWatch", label: "To watch" },
    { value: "watched", label: "Seen" },
];

const FilterBar = ({ current, onChange }: FilterBarProps) => {
    return (
        <div className="mt-10 flex gap-6 border-b border-zinc-800">
            {FILTERS.map((f) => (
                <button
                    key={f.value}
                    onClick={() => onChange(f.value)}
                    className={`-mb-px border-b pb-3 text-sm transition-colors cursor-pointer ${
                        current === f.value
                            ? "border-zinc-100 text-zinc-100"
                            : "border-transparent text-zinc-500 hover:text-zinc-300"
                    }`}
                >
                    {f.label}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;