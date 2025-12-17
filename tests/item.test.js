// tests/product.test.js
const ItemController = require('../controllers/itemController');
const Item = require('../models/Item');

jest.mock('../models/Item');

describe('Item CRUD Controller Test', () => {
  
  test('Read data harus default sorting berdasarkan updatedAt DESC', async () => {
    const req = { query: {} };
    const res = { json: jest.fn() };

    await ItemController.getItems(req, res);

    // Memastikan query ke DB menyertakan ORDER BY updatedAt DESC
    expect(Item.findAll).toHaveBeenCalledWith(expect.objectContaining({
      order: [['updatedAt', 'DESC']]
    }));
  });

  test('Harus bisa menghapus satu data berdasarkan ID', async () => {
    const req = { params: { id: 1 } };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

    Item.destroy = jest.fn().mockResolvedValue(1);

    await ItemController.deleteItem(req, res);

    expect(Item.destroy).toHaveBeenCalledWith({ where: { id: 1 } });
    expect(res.status).toHaveBeenCalledWith(204);
  });
});