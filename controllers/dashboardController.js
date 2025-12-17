const { Op, fn, col } = require('sequelize');
const Item = require('../models/Item');

const getDashboardStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    // Filter tanggal (Poin 6)
    const filter = {
      date: {
        [Op.between]: [startDate, endDate],
      },
    };

    // 1. Agregasi untuk Pie Chart (Distribusi per Kategori)
    const categoryStats = await Item.findAll({
      where: filter,
      attributes: [
        'category',
        [fn('COUNT', col('id')), 'total'],
      ],
      group: ['category'],
    });

    // 2. Agregasi untuk Column Chart (Total Nilai per Tanggal)
    const timelineStats = await Item.findAll({
      where: filter,
      attributes: [
        'date',
        [fn('SUM', col('value')), 'totalValue'],
      ],
      group: ['date'],
      order: [['date', 'ASC']],
    });

    // 3. Ringkasan Data (Poin 7 - Nilai Tambah)
    const totalCount = await Item.count({ where: filter });
    const totalValue = await Item.sum('value', { where: filter });

    const topCategory = categoryStats.length > 0 
    ? categoryStats.reduce((prev, current) => (prev.total > current.total ? prev : current))
    : null;

    const latestData = await Item.findOne({
    order: [['updatedAt', 'DESC']],
    });

    return res.json({
      categoryStats,
      timelineStats,
      summary: {
        totalItems: totalCount,
        totalValue: totalValue || 0,
        topCategory: topCategory ? topCategory.category : '-',
        latestItem: latestData ? latestData.name : '-',
      },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = { getDashboardStats };