import express from 'express';
import userRoutes from './routes/user.routes.js';
import { connectDB, sequelize } from './config/db.js'; 
import './models/user.js'; 

const app = express();
const PORT = 3000;

app.use(express.json()); 
app.use('/api/users', userRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ status: 'error', message: 'Internal Server Error' });
});

// Wrap startup in an async function to ensure connection and sync finish before listening
async function startServer() {
  try {
    // 1. Connect to the database
    await connectDB();
    
    // 2. Sync the models/tables
    await sequelize.sync({ alter: true });
    console.log('Database tables synchronized successfully.');

    // 3. Start the Express server
    app.listen(PORT, () => {
      console.log(`Application running smoothly at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start the application server:', error);
    process.exit(1);
  }
}

startServer();