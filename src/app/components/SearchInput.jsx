import { Search } from "lucide-react";

export function SearchInput() {
  return (
    <div className="px-4 pb-4">
      <div className="flex items-center gap-3 rounded-xl bg-gray-100 px-4 py-3">
        <Search className="h-5 w-5 text-gray-500" />
        <input
          type="text"
          placeholder="Search for workers, plumber, electrician, painter..."
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-500"
        />
      </div>
    </div>
  );
}
