const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Pokedex MERN App...\n');

// Function to run commands
function runCommand(command, description) {
  console.log(`📦 ${description}...`);
  try {
    execSync(command, { stdio: 'inherit' });
    console.log(`✅ ${description} completed!\n`);
  } catch (error) {
    console.error(`❌ Error during ${description}:`, error.message);
    process.exit(1);
  }
}

// Function to create .env file
function createEnvFile() {
  const envPath = path.join(__dirname, 'backend', '.env');
  const envContent = `# MongoDB Connection String
MONGODB_URI=mongodb://localhost:27017/pokedex

# Server Port
PORT=5000

# Optional: MongoDB Atlas URI (if using cloud database)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pokedex?retryWrites=true&w=majority
`;

  if (!fs.existsSync(envPath)) {
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created .env file in backend directory\n');
  } else {
    console.log('ℹ️  .env file already exists in backend directory\n');
  }
}

// Main setup process
async function setup() {
  try {
    // Install root dependencies
    runCommand('npm install', 'Installing root dependencies');

    // Install backend dependencies
    runCommand('cd backend && npm install', 'Installing backend dependencies');

    // Install frontend dependencies
    runCommand('cd frontend && npm install', 'Installing frontend dependencies');

    // Create .env file
    createEnvFile();

    console.log('🎉 Setup completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Make sure MongoDB is running locally or update MONGODB_URI in backend/.env');
    console.log('2. Run "npm run dev" to start both frontend and backend');
    console.log('3. Visit http://localhost:3000 to see the app');
    console.log('4. To seed Pokemon data, make a POST request to /api/pokemon/seed');
    console.log('\n🌟 Happy coding!');

  } catch (error) {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
  }
}

setup();
