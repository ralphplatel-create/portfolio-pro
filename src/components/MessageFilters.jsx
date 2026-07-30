import { FiSearch, FiFilter } from 'react-icons/fi';

/**
 * Barre de recherche et tri pour les messages
 */
export default function MessageFilters({ searchTerm, onSearchChange, filter, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {/* Recherche */}
      <div className="flex-1 min-w-[220px] relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Rechercher par nom, email ou contenu..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition text-sm"
        />
      </div>

      {/* Filtre par date */}
      <div className="relative">
        <FiFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <select
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-8 py-2.5 text-white text-sm appearance-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition cursor-pointer"
        >
          <option value="all">Tous</option>
          <option value="recent">Plus récents</option>
          <option value="old">Plus anciens</option>
        </select>
      </div>
    </div>
  );
}