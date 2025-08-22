import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, Filter, Grid, List } from 'lucide-react';
import PokemonCard from '../components/PokemonCard';
import axios from 'axios';

const GenerationDetail = () => {
  const { gen } = useParams();
  const [generation, setGeneration] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  const generationNames = {
    1: 'Red, Blue & Green',
    2: 'Gold & Silver',
    3: 'Ruby & Sapphire',
    4: 'Diamond & Pearl',
    5: 'Black & White',
    6: 'X & Y',
    7: 'Sun & Moon',
    8: 'Sword & Shield',
    9: 'Scarlet & Violet'
  };

  const types = [
    'normal', 'fire', 'water', 'electric', 'grass', 'ice', 'fighting',
    'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost',
    'dragon', 'dark', 'steel', 'fairy'
  ];

  useEffect(() => {
    fetchGeneration();
  }, [gen]);

  const fetchGeneration = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/generations/${gen}`);
      setGeneration(response.data);
    } catch (error) {
      console.error('Error fetching generation:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPokemon = generation?.pokemon?.filter(pokemon => {
    const matchesSearch = pokemon.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !selectedType || pokemon.types?.includes(selectedType);
    return matchesSearch && matchesType;
  }) || [];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!generation) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-white mb-4">Generation not found</h2>
        <Link
          to="/generations"
          className="inline-flex items-center space-x-2 text-white hover:text-yellow-300 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Generations</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-6"
      >
        <Link
          to="/generations"
          className="inline-flex items-center space-x-2 text-white hover:text-yellow-300 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Generations</span>
        </Link>
      </motion.div>

      {/* Generation Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8 text-center"
      >
        <h1 className="text-5xl font-bold text-white mb-4">
          Generation {gen}
        </h1>
        <p className="text-2xl text-white/80 mb-4">
          {generationNames[gen] || `Generation ${gen}`}
        </p>
        <p className="text-lg text-white/60">
          {generation.count} Pokemon in this generation
        </p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8"
      >
        <div className="grid md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search Pokemon..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/20 backdrop-blur-sm rounded-lg text-black placeholder-white/60 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>

          {/* Type Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-3 bg-white/20 backdrop-blur-sm rounded-lg text-black border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 capitalize"
          >
            <option value="">All Types</option>
            {types.map(type => (
              <option key={type} value={type} className="capitalize">{type}</option>
            ))}
          </select>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedType('');
            }}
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
            Showing {filteredPokemon.length} of {generation.count} Pokemon
          </div>
        </div>
      </motion.div>

      {/* Pokemon Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}
      >
        {filteredPokemon.map((pokemon, index) => (
          <motion.div
            key={pokemon.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <PokemonCard pokemon={pokemon} />
          </motion.div>
        ))}
      </motion.div>

      {filteredPokemon.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <p className="text-white/80 text-lg">No Pokemon found matching your criteria.</p>
        </motion.div>
      )}

      {/* Generation Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-16"
      >
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            Generation {gen} Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                {generation.count}
              </div>
              <div className="text-white/80">Total Pokemon</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                {new Set(generation.pokemon.flatMap(p => p.types || [])).size}
              </div>
              <div className="text-white/80">Unique Types</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                {generation.pokemon.filter(p => p.types?.length > 1).length}
              </div>
              <div className="text-white/80">Dual Types</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                {Math.round(generation.pokemon.reduce((sum, p) => sum + (p.stats ? Object.values(p.stats).reduce((s, stat) => s + stat, 0) : 0), 0) / generation.count)}
              </div>
              <div className="text-white/80">Avg Total Stats</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default GenerationDetail;
