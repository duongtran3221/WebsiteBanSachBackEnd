const Cart = require('../models/giohang');

exports.addToCart = (req, res) => {
  const { ma_nguoi_dung, ma_sach, so_luong } = req.body;

  if (!ma_nguoi_dung || !ma_sach || !so_luong) {
    return res.status(400).json({ success: false, message: 'Thiếu thông tin đầu vào' });
  }

  Cart.getOrCreateGioHang(ma_nguoi_dung, (err, ma_gio_hang) => {
    if (err) {
      console.error('Lỗi lấy giỏ hàng:', err);
      return res.status(500).json({ success: false, message: 'Lỗi lấy giỏ hàng' });
    }

    Cart.addToCart(ma_gio_hang, ma_sach, so_luong, (err2) => {
      if (err2) {
        console.error('Lỗi thêm giỏ hàng:', err2);
        return res.status(500).json({ success: false, message: 'Lỗi thêm sản phẩm vào giỏ hàng' });
      }

      res.json({ success: true, message: 'Thêm vào giỏ hàng thành công', ma_gio_hang });
    });
  });
};

exports.updateQuantity = (req, res) => {
  const { ma_gio_hang, ma_sach, so_luong } = req.body;

  if (!ma_gio_hang || !ma_sach || !so_luong) {
    return res.status(400).json({ success: false, message: 'Thiếu thông tin' });
  }

  Cart.updateQuantity(ma_gio_hang, ma_sach, so_luong, (err, data) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Lỗi cập nhật số lượng', error: err });
    }
    res.json({ success: true, message: 'Cập nhật số lượng thành công' });
  });
};

exports.removeFromCart = (req, res) => {
  const { ma_gio_hang, ma_sach } = req.body;

  if (!ma_gio_hang || !ma_sach) {
    return res.status(400).json({ success: false, message: 'Thiếu thông tin' });
  }

  Cart.removeFromCart(ma_gio_hang, ma_sach, (err, data) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Lỗi xóa sản phẩm khỏi giỏ', error: err });
    }
    res.json({ success: true, message: 'Xóa sản phẩm khỏi giỏ thành công' });
  });
};

exports.getCartDetails = (req, res) => {
  const { ma_nguoi_dung } = req.params;

  if (!ma_nguoi_dung) {
    return res.status(400).json({ success: false, message: 'Thiếu mã người dùng' });
  }

  Cart.getCartDetailsByUser(ma_nguoi_dung, (err, data) => {
    if (err) {
      console.error('Lỗi lấy chi tiết giỏ:', err);
      return res.status(500).json({ success: false, message: 'Lỗi server' });
    }

    res.json({ success: true, data });
  });
};
