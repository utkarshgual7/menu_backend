import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import errorHandler from './src/middleware/errorHandler.js';
import categoryRoutes from './src/routes/categoryRoutes.js';
import subCategoryRoutes from './src/routes/subCategoryRoutes.js';
import itemRoutes from './src/routes/itemRoutes.js';

// Server initialization and configuration
dotenv.config();
const app = express();

// CORS configuration for frontend (incase of integration with frontend)
app.use(cors());
app.use(express.json());

// We have used Mongoose to connect to the MongoDB database.
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// routing configuration for the menu management API
app.use('/api', categoryRoutes);
app.use('/api', subCategoryRoutes);
app.use('/api', itemRoutes);

// Simple health check endpoint to verify server is running
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Error Handling Middleware
app.use(errorHandler);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
