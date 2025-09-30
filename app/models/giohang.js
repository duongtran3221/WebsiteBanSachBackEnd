const db = require('../storage/db');

const Cart = {
    getOrCreateGioHang: (ma_nguoi_dung, callback) => {
        db.query('CALL sp_get_or_create_gio_hang(?, @out_ma_gio_hang)', [ma_nguoi_dung], (err1) => {
            if (err1) return callback(err1);

            db.query('SELECT @out_ma_gio_hang AS ma_gio_hang', (err2, results) => {
                if (err2) return callback(err2);

                const ma_gio_hang = results[0]?.ma_gio_hang;
                callback(null, ma_gio_hang);
            });
        });
    }
    ,
    addToCart: (ma_gio_hang, ma_sach, so_luong, callback) => {
        db.query('CALL sp_add_to_cart(?, ?, ?)', [ma_gio_hang, ma_sach, so_luong], (err, results) => {
            if (err) return callback(err);
            callback(null, results);
        });
    },

    updateQuantity: (ma_gio_hang, ma_sach, so_luong, callback) => {
        db.query('CALL sp_update_cart_quantity(?, ?, ?)', [ma_gio_hang, ma_sach, so_luong], (err, results) => {
            if (err) return callback(err);
            callback(null, results);
        });
    },

    removeFromCart: (ma_gio_hang, ma_sach, callback) => {
        db.query('CALL sp_remove_from_cart(?, ?)', [ma_gio_hang, ma_sach], (err, results) => {
            if (err) return callback(err);
            callback(null, results);
        });
    },
    getCartDetailsByUser: (ma_nguoi_dung, callback) => {
        const sql = `CALL sp_get_cart_details_by_user(?)`;
        db.query(sql, [ma_nguoi_dung], (err, results) => {
            if (err) return callback(err);
            callback(null, results[0]);
        });
    }

};

module.exports = Cart;
