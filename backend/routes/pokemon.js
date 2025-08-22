const express = require('express');
const router = express.Router();
const Pokemon = require('../models/Pokemon');
const axios = require('axios');

// Get all Pokemon with pagination
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 20, generation, type, search } = req.query;
    const skip = (page - 1) * limit;
    
    let query = {};
    
    if (generation) {
      query.generation = parseInt(generation);
    }
    
    if (type) {
      query.types = type;
    }
    
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    const pokemon = await Pokemon.find(query)
      .sort({ id: 1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Pokemon.countDocuments(query);
    
    res.json({
      pokemon,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Pokemon by generation
router.get('/generation/:gen', async (req, res) => {
  try {
    const { gen } = req.params;
    const pokemon = await Pokemon.find({ generation: parseInt(gen) }).sort({ id: 1 });
    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single Pokemon by ID
router.get('/:id', async (req, res) => {
  try {
    const pokemon = await Pokemon.findOne({ id: parseInt(req.params.id) });
    if (!pokemon) {
      return res.status(404).json({ error: 'Pokemon not found' });
    }
    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Pokemon by name
router.get('/name/:name', async (req, res) => {
  try {
    const pokemon = await Pokemon.findOne({ 
      name: { $regex: req.params.name, $options: 'i' } 
    });
    if (!pokemon) {
      return res.status(404).json({ error: 'Pokemon not found' });
    }
    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Seed Pokemon data from PokeAPI
router.post('/seed', async (req, res) => {
  try {
    const generations = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    let totalAdded = 0;
    
    for (const gen of generations) {
      const response = await axios.get(`https://pokeapi.co/api/v2/generation/${gen}`);
      const pokemonSpecies = response.data.pokemon_species;
      
      for (const species of pokemonSpecies) {
        const pokemonId = species.url.split('/').slice(-2)[0];
        const pokemonResponse = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
        const pokemonData = pokemonResponse.data;
        
        // Check if Pokemon already exists
        const existingPokemon = await Pokemon.findOne({ id: pokemonData.id });
        if (existingPokemon) continue;
        
        const pokemon = new Pokemon({
          id: pokemonData.id,
          name: pokemonData.name,
          types: pokemonData.types.map(t => t.type.name),
          height: pokemonData.height,
          weight: pokemonData.weight,
          abilities: pokemonData.abilities.map(a => ({
            name: a.ability.name,
            is_hidden: a.is_hidden
          })),
          stats: {
            hp: pokemonData.stats[0].base_stat,
            attack: pokemonData.stats[1].base_stat,
            defense: pokemonData.stats[2].base_stat,
            special_attack: pokemonData.stats[3].base_stat,
            special_defense: pokemonData.stats[4].base_stat,
            speed: pokemonData.stats[5].base_stat
          },
          sprites: pokemonData.sprites,
          generation: gen,
          base_experience: pokemonData.base_experience
        });
        
        await pokemon.save();
        totalAdded++;
      }
    }
    
    res.json({ message: `Successfully added ${totalAdded} Pokemon to database` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
