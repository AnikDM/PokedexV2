import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Zap, Shield, TrendingUp } from 'lucide-react';

const PokemonCard = ({ pokemon }) => {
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

  const getTotalStats = () => {
    if (!pokemon.stats) return 0;
    return Object.values(pokemon.stats).reduce((sum, stat) => sum + stat, 0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.1 }}
      className="pokemon-card bg-white/90 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden hover:shadow-xl"
    >
      <Link to={`/pokemon/${pokemon.id}`}>
        <div className="relative p-6">
          {/* Pokemon Image */}
          <div className="flex justify-center mb-4">
            <motion.img
              whileHover={{ scale: 1.1 }}
              src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
              alt={pokemon.name}
              className="w-32 h-32 object-contain"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/128x128?text=Pokemon';
              }}
            />
          </div>

          {/* Pokemon Info */}
          <div className="text-center">
            <h3 className="text-lg font-bold text-gray-800 capitalize mb-2">
              {pokemon.name}
            </h3>
            <p className="text-sm text-gray-600 mb-3">#{pokemon.id.toString().padStart(3, '0')}</p>

            {/* Types */}
            <div className="flex justify-center gap-2 mb-4">
              {pokemon.types?.map((type, index) => (
                <span
                  key={index}
                  className={`${getTypeColor(type)} type-badge capitalize`}
                >
                  {type}
                </span>
              ))}
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
              <div className="flex items-center justify-center space-x-1">
                <Heart className="w-3 h-3 text-red-500" />
                <span>HP: {pokemon.stats?.hp || 'N/A'}</span>
              </div>
              <div className="flex items-center justify-center space-x-1">
                <Zap className="w-3 h-3 text-yellow-500" />
                <span>ATK: {pokemon.stats?.attack || 'N/A'}</span>
              </div>
              <div className="flex items-center justify-center space-x-1">
                <Shield className="w-3 h-3 text-blue-500" />
                <span>DEF: {pokemon.stats?.defense || 'N/A'}</span>
              </div>
              <div className="flex items-center justify-center space-x-1">
                <TrendingUp className="w-3 h-3 text-green-500" />
                <span>SPD: {pokemon.stats?.speed || 'N/A'}</span>
              </div>
            </div>

            {/* Total Stats */}
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Total: {getTotalStats()}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PokemonCard;
