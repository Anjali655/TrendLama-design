import { Search } from "lucide-react";
import React from "react";

const SearchBar = () => {
    return (
        <div className="hidden sm:flex items-center gap-2 border border-gray-300 rounded-full ring-1 ring-gray-200 px-4 py-2 shadow-sm hover:shadow-md transition-shadow cursor-text">
            <Search className="w-4 h-4" />
            <input
                id="search"
                type="text"
                placeholder="Search..."
                className="text-sm outline-0 text-gray-400"
            />
        </div>
    );
};

export default SearchBar;
