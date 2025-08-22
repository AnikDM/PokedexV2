import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Zap, Shield, TrendingUp, Ruler, Weight } from 'lucide-react';
import axios from 'axios';

const PokemonDetail = () => {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPokemon();
  }, [id]);

  const fetchPokemon = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`/api/pokemon/${id}`);
      setPokemon(response.data);
    } catch (error) {
      setError('Pokemon not found');
      console.error('Error fetching Pokemon:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type) => {
    const typeColors = {
      normal: 'bg-gray-500',
      fire: 'bg-red-500',
      water: 'bg-blue-500',
      electric: 'bg-yellow-500',
      grass: 'bg-green-500',
      ice: 'bg-cyan-400',
      fighting: 'bg-red-700',
      poison: 'bg-purple-500',
      ground: 'bg-yellow-600',
      flying: 'bg-indigo-400',
      psychic: 'bg-pink-500',
      bug: 'bg-green-600',
      rock: 'bg-yellow-800',
      ghost: 'bg-purple-700',
      dragon: 'bg-indigo-700',
      dark: 'bg-gray-800',
      steel: 'bg-gray-400',
      fairy: 'bg-pink-300'
    };
    return typeColors[type] || 'bg-gray-500';
  };

  const getStatColor = (statName, value) => {
    if (value >= 100) return 'text-green-500';
    if (value >= 80) return 'text-yellow-500';
    if (value >= 60) return 'text-orange-500';
    return 'text-red-500';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-white mb-4">{error}</h2>
        <Link
          to="/pokemon"
          className="inline-flex items-center space-x-2 text-white hover:text-yellow-300 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Pokemon List</span>
        </Link>
      </div>
    );
  }

  if (!pokemon) return null;

  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-6"
      >
        <Link
          to="/pokemon"
          className="inline-flex items-center space-x-2 text-white hover:text-yellow-300 transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Pokemon List</span>
        </Link>
      </motion.div>

      {/* Pokemon Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8"
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Pokemon Image */}
          <div className="flex justify-center">
            <motion.img
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
              alt={pokemon.name}
              className="w-64 h-64 object-contain"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/256x256?text=Pokemon';
              }}
            />
          </div>

          {/* Pokemon Info */}
          <div>
            <h1 className="text-4xl font-bold text-white capitalize mb-2">
              {pokemon.name}
            </h1>
            <p className="text-2xl text-white/80 mb-4">
              #{pokemon.id.toString().padStart(3, '0')}
            </p>

            {/* Types */}
            <div className="flex gap-2 mb-6">
              {pokemon.types?.map((type, index) => (
                <span
                  key={index}
                  className={`${getTypeColor(type)} type-badge capitalize text-lg px-4 py-2`}
                >
                  {type}
                </span>
              ))}
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center space-x-2 text-white">
                <Ruler className="w-5 h-5" />
                <span>Height: {pokemon.height / 10}m</span>
              </div>
              <div className="flex items-center space-x-2 text-white">
                <Weight className="w-5 h-5" />
                <span>Weight: {pokemon.weight / 10}kg</span>
              </div>
            </div>

            {/* Abilities */}
            {pokemon.abilities && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-2">Abilities</h3>
                <div className="space-y-1">
                  {pokemon.abilities.map((ability, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="text-white capitalize">{ability.name}</span>
                      {ability.is_hidden && (
                        <span className="text-xs bg-yellow-500 text-black px-2 py-1 rounded">
                          Hidden
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Stats Section */}
      {pokemon.stats && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Base Stats</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(pokemon.stats).map(([statName, value]) => (
              <div key={statName} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {statName === 'hp' && <Heart className="w-5 h-5 text-red-500" />}
                    {statName === 'attack' && <Zap className="w-5 h-5 text-yellow-500" />}
                    {statName === 'defense' && <Shield className="w-5 h-5 text-blue-500" />}
                    {statName === 'special_attack' && <Zap className="w-5 h-5 text-purple-500" />}
                    {statName === 'special_defense' && <Shield className="w-5 h-5 text-green-500" />}
                    {statName === 'speed' && <TrendingUp className="w-5 h-5 text-cyan-500" />}
                    <span className="text-white capitalize font-medium">
                      {statName.replace('_', ' ')}
                    </span>
                  </div>
                  <span className={`font-bold ${getStatColor(statName, value)}`}>
                    {value}
                  </span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      value >= 100 ? 'bg-green-500' :
                      value >= 80 ? 'bg-yellow-500' :
                      value >= 60 ? 'bg-orange-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${(value / 150) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Total Stats */}
          <div className="mt-6 pt-6 border-t border-white/20">
            <div className="flex items-center justify-between">
              <span className="text-white font-semibold">Total</span>
              <span className="text-white font-bold">
                {Object.values(pokemon.stats).reduce((sum, stat) => sum + stat, 0)}
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/10 backdrop-blur-sm rounded-xl p-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6">Additional Information</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Generation</h3>
            <p className="text-white/80">Generation {pokemon.generation}</p>
          </div>
          {pokemon.base_experience && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Base Experience</h3>
              <p className="text-white/80">{pokemon.base_experience}</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default PokemonDetail;
