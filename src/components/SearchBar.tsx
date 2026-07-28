import { useEffect, useState } from "react";

interface Props {
  onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: Props) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const t = setTimeout(() => onSearch(value.trim()), 350);
    return () => clearTimeout(t);
  }, [value, onSearch]);

  return (
    <div className="sticky top-0 z-10 bg-[#0b0c10]/95 px-4 py-3 backdrop-blur">
      <input
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search for a movie..."
        className="w-full rounded-xl border border-edge bg-panel2 px-4 py-2.5 text-white outline-none placeholder:text-slate-500 focus:border-accent"
      />
    </div>
  );
}
