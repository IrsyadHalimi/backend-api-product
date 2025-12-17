const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/database');
const syncController = require('./controllers/syncController');
const itemController = require('./controllers/itemController');
const dashboardController = require('./controllers/dashboardController');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.post('/api/sync', syncController.syncData);
app.get('/api/sync/status', syncController.getLastSync);

app.get('/api/items', itemController.getItems);      // Read
app.post('/api/items', itemController.createItem);    // Create Manual
app.put('/api/items/:id', itemController.updateItem); // Update
app.delete('/api/items/:id', itemController.deleteItem); // Delete

app.get('/api/dashboard/stats', dashboardController.getDashboardStats);

// Database Initialization
const startServer = async () => {
  try {
    await sequelize.authenticate();
    // force: false memastikan tabel tidak dihapus setiap restart
    await sequelize.sync({ force: false });
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

startServer();