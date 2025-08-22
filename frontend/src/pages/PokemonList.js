import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Grid, List } from 'lucide-react';
import PokemonCard from '../components/PokemonCard';
import axios from 'axios';

const PokemonList = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGeneration, setSelectedGeneration] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPokemons, setTotalPokemons] = useState(0);
  const [viewMode, setViewMode] = useState('grid');

  const generations = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const types = [
    'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting',
    'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost',
    'dragon', 'dark', 'steel', 'fairy'
  ];

  useEffect(() => {
    fetchPokemon();
  }, [currentPage, selectedGeneration, selectedType, searchTerm]);

  const fetchPokemon = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: 20,
        ...(selectedGeneration && { generation: selectedGeneration }),
        ...(selectedType && { type: selectedType }),
        ...(searchTerm && { search: searchTerm })
      };

      const response = await axios.get('/api/pokemon', { params });
      console.log(response.data);
      setPokemon(response.data.pokemon);
      setTotalPages(response.data.totalPages);
      setTotalPokemons(response.data.total);
    } catch (error) {
      console.error('Error fetching Pokemon:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleGenerationChange = (e) => {
    setSelectedGeneration(e.target.value);
    setCurrentPage(1);
  };

  const handleTypeChange = (e) => {
    setSelectedType(e.target.value);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedGeneration('');
    setSelectedType('');
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-white mb-4">Pokemon Directory</h1>
        <p className="text-white/80">Explore all Pokemon with detailed information and stats</p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8"
      >
        <div className="grid md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search Pokemon..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-3 bg-white/20 backdrop-blur-sm rounded-lg text-black placeholder-white/60 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>

          {/* Generation Filter */}
          <select
            value={selectedGeneration}
            onChange={handleGenerationChange}
            className="px-4 py-3 bg-white/20 backdrop-blur-sm rounded-lg text-black border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <option value="">All Generations</option>
            {generations.map(gen => (
              <option key={gen} value={gen}>Generation {gen}</option>
            ))}
          </select>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={handleTypeChange}
            className="px-4 py-3 bg-white/20 backdrop-blur-sm rounded-lg text-black border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 capitalize"
          >
            <option value="">All Types</option>
            {types.map(type => (
              <option key={type} value={type} className="capitalize">{type}</option>
            ))}
          </select>

          {/* Clear Filters */}
          <button
            onClick={clearFilters}
            className="px-4 py-3 bg-red-500/20 hover:bg-red-500/30 backdrop-blur-sm rounded-lg text-white border border-red-500/30 transition-all duration-200"
          >
            Clear Filters
          </button>
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center space-x-2">
            <span className="text-white/80">View:</span>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white/20' : 'bg-white/10'}`}
            >
              <Grid className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-white/20' : 'bg-white/10'}`}
            >
              <List className="w-5 h-5 text-white" />
            </button>
          </div>
          
          <div className="text-white/80">
            Showing {pokemon.length} of {totalPokemons} Pokemons
          </div>
        </div>
      </motion.div>

      {/* Pokemon Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}
      >
        {pokemon.map((pokemon, index) => (
          <motion.div
            key={pokemon.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <PokemonCard pokemon={pokemon} />
          </motion.div>
        ))}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center items-center space-x-2 mt-8"
        >
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/30 transition-all duration-200"
          >
            Previous
          </button>
          
          <span className="text-white px-4 py-2">
            Page {currentPage} of {totalPages}
          </span>
          
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/30 transition-all duration-200"
          >
            Next
          </button>
        </motion.div>
      )}

      {pokemon.length === 0 && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-white/80 text-lg">No Pokemon found matching your criteria.</p>
        </motion.div>
      )}
    </div>
  );
};

export default PokemonList;
