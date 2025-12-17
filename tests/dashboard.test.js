const { getDashboardStats } = require('../controllers/dashboardController');
const Item = require('../models/Item');
const { Op } = require('sequelize');

// Mocking Sequelize Model
jest.mock('../models/Item');

describe('Dashboard Stats Controller Test', () => {
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // --- TEST POIN 6: FILTER TANGGAL ---
  test('Harus memfilter data berdasarkan range tanggal yang diberikan', async () => {
    const req = {
      query: { startDate: '2023-01-01', endDate: '2023-01-31' }
    };
    const res = { json: jest.fn(), status: jest.fn().mockReturnThis() };

    // Mocking return value untuk findAll
    Item.findAll.mockResolvedValue([]);
    Item.count.mockResolvedValue(0);
    Item.sum.mockResolvedValue(0);

    await getDashboardStats(req, res);

    // Memastikan query Sequelize menggunakan Op.between dengan tanggal yang benar
    expect(Item.findAll).toHaveBeenCalledWith(expect.objectContaining({
      where: {
        date: {
          [Op.between]: ['2023-01-01', '2023-01-31']
        }
      }
    }));
  });

  // --- TEST POIN 5: DEFAULT 1 BULAN ---
  test('Harus menggunakan default range 1 bulan jika startDate/endDate tidak dikirim', async () => {
    const req = { query: {} }; // Query kosong
    const res = { json: jest.fn(), status: jest.fn().mockReturnThis() };

    Item.findAll.mockResolvedValue([]);
    Item.count.mockResolvedValue(0);

    await getDashboardStats(req, res);

    const callArgs = Item.findAll.mock.calls[0][0].where.date[Op.between];
    
    // Validasi bahwa startDate adalah 1 bulan sebelum endDate
    const start = new Date(callArgs[0]);
    const end = new Date(callArgs[1]);
    
    const diffInMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    
    expect(diffInMonths).toBe(1);
  });

  // --- TEST POIN 5: AGREGASI ---
  test('Harus mengembalikan struktur data untuk Pie dan Column chart', async () => {
    const req = { query: { startDate: '2023-01-01', endDate: '2023-01-31' } };
    const res = { json: jest.fn(), status: jest.fn().mockReturnThis() };

    // Simulasi data dari DB
    Item.findAll
      .mockResolvedValueOnce([{ category: 'Electronics', total: 5 }]) // Pie stats
      .mockResolvedValueOnce([{ date: '2023-01-01', totalValue: 1000 }]); // Timeline stats

    await getDashboardStats(req, res);

    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({
      categoryStats: expect.any(Array),
      timelineStats: expect.any(Array),
      summary: expect.any(Object)
    }));
  });
});