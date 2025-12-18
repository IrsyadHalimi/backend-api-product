const axios = require('axios');
const Item = require('../models/Item');
const SystemLog = require('../models/SystemLog');

const syncData = async (req, res) => {
  try {
    const { data: apiResponse } = await axios.get('https://dummyjson.com/products?limit=100');
    const apiData = apiResponse.products;

    if (!apiData || apiData.length === 0) {
      return res.status(400).json({ message: 'No data found from Public API' });
    }

    const syncPromises = apiData.map((item) => {
      const randomDays = Math.floor(Math.random() * 30);
      // date = tanggal representatif data (release/fetched date)
      const generatedDate = new Date();
      generatedDate.setDate(generatedDate.getDate() - randomDays);

      return Item.upsert({
        external_id: item.id,
        name: item.title,
        category: item.category,
        value: item.price,
        date: generatedDate,
      });
    });

    await Promise.all(syncPromises);

    const now = new Date();
    await SystemLog.upsert({
      key: 'last_sync_items',
      value: now,
    });

    return res.json({
      status: 'success',
      message: `Successfully synced ${apiData.length} items`,
      lastSync: now,
    });
  } catch (error) {
    return res.status(500).json({
      error: 'Sync failed',
      detail: error.message,
    });
  }
};

// Mengambil data last_sync
const getLastSync = async (req, res) => {
  try {
    const log = await SystemLog.findByPk('last_sync_items');
    return res.json({ last_sync: log ? log.value : null });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  syncData,
  getLastSync,
};