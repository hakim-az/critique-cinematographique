import { Search, X } from "lucide-react";

interface IProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export default function SearchBar({ searchTerm, onSearchChange }: IProps) {
  const handleClear = () => {
    onSearchChange("");
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-indigo-600 mb-2">
          Ma Cinémathèque
        </h1>
        <p className="text-gray-600">
          Découvrez et gérez votre collection de films
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <Search className="text-gray-400" size={20} />
        </div>

        <input
          type="text"
          placeholder="Rechercher un film par titre, réalisateur..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-12 py-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all duration-200 text-gray-800 placeholder-gray-400"
        />

        {searchTerm && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
            title="Effacer la recherche"
          >
            <X className="text-gray-400 hover:text-gray-600" size={20} />
          </button>
        )}
      </div>

      {/* Search Info */}
      {searchTerm && (
        <div className="mt-3 text-sm text-gray-500 text-center">
          Recherche :{" "}
          <span className="font-medium text-purple-600">"{searchTerm}"</span>
        </div>
      )}
    </div>
  );
}
