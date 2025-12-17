// tests/sync.test.js
const SyncController = require('../controllers/syncController');
const Item = require('../models/Item'); // Asumsi menggunakan ORM seperti Sequelize/Mongoose
const axios = require('axios');

jest.mock('axios');
jest.mock('../models/Item'); // Mocking database model

describe('Sync Controller Test', () => {
  const mockApiData = {
    data: {
      products: [{ id: 1, title: 'iPhone', category: 'smartphones', meta: { createdAt: '2024-01-01' } }]
    }
  };

  test('Harus melakukan sinkronisasi dan mencatat last_sync', async () => {
    axios.get.mockResolvedValue(mockApiData);
    
    // Mocking fungsi database (Upsert: Update if exists, else Insert)
    Item.upsert = jest.fn().mockResolvedValue([true]);

    const req = {}; 
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    await SyncController.syncData(req, res);

    expect(axios.get).toHaveBeenCalledWith(expect.stringContaining('dummyjson.com/products'));
    expect(Item.upsert).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      status: 'success',
      message: expect.stringContaining('Successfully synced'), 
      lastSync: expect.any(Date)
    }));
  });
});