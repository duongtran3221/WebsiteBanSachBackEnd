const ThongKe = require('../models/thongke');

exports.getThongKeHomNay = (req, res) => {
  ThongKe.layThongKeHomNay((err, data) => {
    if (err) {
      console.error('Lỗi thống kê:', err);
      return res.status(500).json({ success: false, message: 'Lỗi hệ thống' });
    }

    res.json({ success: true, data });
  });
};

exports.getBestSellingBooks = (req, res) => {
    const limit = parseInt(req.query.limit) || 10;

    ThongKe.getBestSellingBooks(limit, (err, data) => {
        if (err) {
            console.error('Lỗi lấy sách bán chạy:', err);
            return res.status(500).json({
                success: false,
                message: 'Lỗi hệ thống'
            });
        }

        res.json({
            success: true,
            data
        });
    });
};