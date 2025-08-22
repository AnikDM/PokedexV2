# Pokedex MERN App

A beautiful and comprehensive Pokedex application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) that allows users to explore all Pokemon generations with detailed information, stats, and beautiful artwork.

## 🌟 Features

### Frontend Features
- **Beautiful Modern UI** - Glassmorphism design with smooth animations
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Search & Filter** - Search Pokemon by name, filter by generation and type
- **Generation Categories** - Browse Pokemon organized by generations
- **Detailed Pokemon Pages** - Comprehensive stats, abilities, and information
- **Smooth Animations** - Framer Motion animations for enhanced UX
- **Type Badges** - Color-coded Pokemon type indicators
- **Grid/List View** - Toggle between different viewing modes

### Backend Features
- **RESTful API** - Complete CRUD operations for Pokemon data
- **MongoDB Integration** - Scalable database with optimized queries
- **PokeAPI Integration** - Automatic data seeding from official Pokemon API
- **Pagination** - Efficient data loading with pagination support
- **Search & Filter** - Advanced filtering and search capabilities
- **Error Handling** - Comprehensive error handling and validation

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pokedex-mern
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/pokedex
   PORT=5000
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

This will start both the backend server (port 5000) and frontend development server (port 3000).

## 📁 Project Structure

```
pokedex-mern/
├── backend/
│   ├── models/
│   │   └── Pokemon.js
│   ├── routes/
│   │   ├── pokemon.js
│   │   └── generations.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── PokemonCard.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── PokemonList.js
│   │   │   ├── PokemonDetail.js
│   │   │   ├── Generations.js
│   │   │   └── GenerationDetail.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
├── package.json
└── README.md
```

## 🎯 API Endpoints

### Pokemon Routes
- `GET /api/pokemon` - Get all Pokemon with pagination and filters
- `GET /api/pokemon/:id` - Get specific Pokemon by ID
- `GET /api/pokemon/name/:name` - Get Pokemon by name
- `GET /api/pokemon/generation/:gen` - Get Pokemon by generation
- `POST /api/pokemon/seed` - Seed database with Pokemon data

### Generation Routes
- `GET /api/generations` - Get all generations with Pokemon counts
- `GET /api/generations/:gen` - Get specific generation details

## 🎨 UI/UX Features

### Design System
- **Color Palette** - Pokemon-themed colors with type-specific badges
- **Typography** - Modern Poppins font family
- **Animations** - Smooth transitions and hover effects
- **Glassmorphism** - Modern glass-like UI elements
- **Responsive Grid** - Adaptive layouts for all screen sizes

### Interactive Elements
- **Hover Effects** - Cards lift and glow on hover
- **Loading States** - Beautiful loading spinners
- **Search Functionality** - Real-time search with debouncing
- **Filter Options** - Multiple filter combinations
- **Pagination** - Smooth page transitions

## 🛠️ Technologies Used

### Frontend
- **React.js** - Modern UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware

## 📊 Data Structure

### Pokemon Schema
```javascript
{
  id: Number,
  name: String,
  types: [String],
  height: Number,
  weight: Number,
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
    other: {
      'official-artwork': {
        front_default: String
      }
    }
  },
  generation: Number,
  base_experience: Number
}
```

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to Heroku, Vercel, or your preferred platform

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy to Netlify, Vercel, or your preferred platform
3. Update API endpoints for production

## 🔧 Development Scripts

```bash
# Install all dependencies
npm run install-all

# Start both frontend and backend
npm run dev

# Start only backend
npm run server

# Start only frontend
npm run client

# Build frontend for production
cd frontend && npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [PokeAPI](https://pokeapi.co/) for providing Pokemon data
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lucide](https://lucide.dev/) for beautiful icons

---

**Enjoy exploring the Pokemon world! 🎮✨**
