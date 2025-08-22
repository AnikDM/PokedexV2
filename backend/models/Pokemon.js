const mongoose = require('mongoose');

const pokemonSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true,
    unique: true
  },
  types: [{
    type: String,
    required: true
  }],
  height: {
    type: Number,
    required: true
  },
  weight: {
    type: Number,
    required: true
  },
  abilities: [{
    name: String,
    is_hidden: Boolean
  }],
  stats: {
    hp: Number,
    attack: Number,
    defense: Number,
    special_attack: Number,
    special_defense: Number,
    speed: Number
  },
  sprites: {
    front_default: String,
    front_shiny: String,
    back_default: String,
    back_shiny: String,
    other: {
      'official-artwork': {
        front_default: String
      }
    }
  },
  generation: {
    type: Number,
    required: true
  },
  description: String,
  category: String,
  base_experience: Number
}, {
  timestamps: true
});

// Index for better query performance
pokemonSchema.index({ generation: 1, name: 1 });
pokemonSchema.index({ types: 1 });

module.exports = mongoose.model('Pokemon', pokemonSchema);
