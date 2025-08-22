import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Zap, Users, Search, Database } from 'lucide-react';
import axios from 'axios';

const Navbar = () => {
  const location = useLocation();
  const [isSeeding, setIsSeeding] = useState(false);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/pokemon', label: 'Pokemon', icon: Search },
    { path: '/generations', label: 'Generations', icon: Users },
  ];

  const handleSeedPokemons = async () => {
    if (isSeeding) return;
    
    setIsSeeding(true);
    try {
      const response = await axios.post('/api/pokemon/seed');
      alert(`Successfully seeded ${response.data.count} Pokemon!`);
    } catch (error) {
      console.error('Error seeding Pokemon:', error);
      alert('Error seeding Pokemon. Please try again.');
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-md border-b border-white/20 shadow-lg"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center"
            >
              <Zap className="w-6 h-6 text-white" />
            </motion.div>
            <span className="text-xl font-bold text-white">Pokedex</span>
          </Link>

          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSeedPokemons}
              disabled={isSeeding}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                isSeeding
                  ? 'bg-gray-500 text-white cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              <Database className="w-5 h-5" />
              <span className="font-medium">
                {isSeeding ? 'Seeding...' : 'Seed Pokemons'}
              </span>
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-white p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
