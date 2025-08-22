const express = require('express');
const router = express.Router();
const Pokemon = require('../models/Pokemon');

// Get all generations with Pokemon count
router.get('/', async (req, res) => {
  try {
    const generations = await Pokemon.aggregate([
      {
        $group: {
          _id: '$generation',
          count: { $sum: 1 },
          pokemon: { $push: { id: '$id', name: '$name', types: '$types', sprites: '$sprites' } }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);
    
    res.json(generations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get specific generation details
router.get('/:gen', async (req, res) => {
  try {
    const { gen } = req.params;
    const pokemon = await Pokemon.find({ generation: parseInt(gen) })
      .select('id name types sprites stats')
      .sort({ id: 1 });
    
    const generationInfo = {
      generation: parseInt(gen),
      count: pokemon.length,
      pokemon: pokemon
    };
    
    res.json(generationInfo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
