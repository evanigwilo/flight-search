import { HiOutlineSearch } from "react-icons/hi";
import { SearchForm } from "@/features/search/SearchForm";

export const SearchHeader = () => {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-surface shadow-sm">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 px-4 py-2">
        {/* Title + search icon */}
        <div className="flex items-center gap-2">
          <HiOutlineSearch className="h-6 w-6 text-primary" />
          <h1 className="text-lg font-semibold text-neutral-900">
            Search Flights
          </h1>
        </div>

        {/* Search form */}
        <div className="flex-1 w-full md:max-w-3xl">
          <SearchForm />
        </div>
      </div>
    </header>
  );
};
