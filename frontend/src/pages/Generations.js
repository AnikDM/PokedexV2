import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, ArrowRight, Star } from 'lucide-react';
import axios from 'axios';

const Generations = () => {
  const [generations, setGenerations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGenerations();
  }, []);

  const fetchGenerations = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/generations');
      setGenerations(response.data);
    } catch (error) {
      console.error('Error fetching generations:', error);
    } finally {
      setLoading(false);
    }
  };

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

  const generationColors = {
    1: 'from-red-500 to-blue-500',
    2: 'from-yellow-500 to-gray-500',
    3: 'from-red-600 to-blue-600',
    4: 'from-blue-400 to-pink-400',
    5: 'from-gray-800 to-white',
    6: 'from-blue-500 to-yellow-500',
    7: 'from-yellow-400 to-orange-500',
    8: 'from-blue-600 to-red-600',
    9: 'from-orange-500 to-purple-500'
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
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold text-white mb-4">Pokemon Generations</h1>
        <p className="text-xl text-white/80 max-w-3xl mx-auto">
          Explore Pokemon organized by their generations. Each generation brings new Pokemon, 
          mechanics, and adventures to discover.
        </p>
      </motion.div>

      {/* Generations Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {generations.map((gen, index) => (
          <motion.div
            key={gen._id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group"
          >
            <Link to={`/generations/${gen._id}`}>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 h-full hover:bg-white/20 transition-all duration-300 border border-white/20">
                {/* Generation Header */}
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${generationColors[gen._id] || 'from-gray-500 to-gray-600'} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Generation {gen._id}
                  </h2>
                  
                  <p className="text-white/80 text-sm mb-4">
                    {generationNames[gen._id] || `Generation ${gen._id}`}
                  </p>
                  
                  <div className="flex items-center justify-center space-x-2 text-white/60">
                    <Star className="w-4 h-4" />
                    <span className="text-sm">{gen.count} Pokemon</span>
                  </div>
                </div>

                {/* Sample Pokemon */}
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {gen.pokemon.slice(0, 6).map((pokemon, pokemonIndex) => (
                    <motion.div
                      key={pokemon.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 + pokemonIndex * 0.05 }}
                      className="bg-white/20 rounded-lg p-2 text-center"
                    >
                      <img
                        src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
                        alt={pokemon.name}
                        className="w-12 h-12 object-contain mx-auto mb-1"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/48x48?text=P';
                        }}
                      />
                      <p className="text-xs text-white capitalize truncate">
                        {pokemon.name}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* View More Button */}
                <div className="flex items-center justify-center space-x-2 text-white/80 group-hover:text-white transition-colors duration-200">
                  <span className="text-sm">View All Pokemon</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-16 text-center"
      >
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6">Generation Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                {generations.length}
              </div>
              <div className="text-white/80">Total Generations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                {generations.reduce((sum, gen) => sum + gen.count, 0)}
              </div>
              <div className="text-white/80">Total Pokemon</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                {Math.round(generations.reduce((sum, gen) => sum + gen.count, 0) / generations.length)}
              </div>
              <div className="text-white/80">Avg per Generation</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">
                {generations[generations.length - 1]?._id || 9}
              </div>
              <div className="text-white/80">Latest Generation</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Generations;
