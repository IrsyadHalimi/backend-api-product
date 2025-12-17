const Item = require('../models/Item');

/**
 * READ: Mengambil semua data (Poin 3)
 * Default sorting berdasarkan updatedAt DESC (Poin 3)
 */
const getItems = async (req, res) => {
  try {
    const items = await Item.findAll({
      order: [['updatedAt', 'DESC']],
    });
    return res.json(items);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

/**
 * CREATE: Input data manual (Poin 3)
 */
const createItem = async (req, res) => {
  try {
    const {
      name, category, value, date,
    } = req.body;

    const newItem = await Item.create({
      external_id: Date.now(), // Unique ID untuk input manual agar tidak bentrok dengan API
      name,
      category,
      value,
      date,
    });

    return res.status(201).json(newItem);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

/**
 * UPDATE: Edit data satuan (Poin 3)
 */
const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name, category, value, date,
    } = req.body;

    const [updated] = await Item.update(
      {
        name, category, value, date,
      },
      { where: { id } },
    );

    if (updated) {
      const updatedItem = await Item.findByPk(id);
      return res.status(200).json(updatedItem);
    }
    
    return res.status(404).json({ error: 'Data tidak ditemukan' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

/**
 * DELETE: Menghapus data satuan (Poin 3)
 */
const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Item.destroy({
      where: { id },
    });

    if (deleted) {
      return res.status(204).send('Data berhasil dihapus');
    }
    
    return res.status(404).json({ error: 'Data tidak ditemukan' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getItems,
  createItem,
  updateItem,
  deleteItem,
};