// models/donhang.js
const db = require('../storage/db');

const DonHangModel = {
    getByPage: (page, pageSize, searchTerm, statusFilter, callback) => {
        db.query(
            'CALL sp_get_don_hang_paged(?, ?, ?, ?)',
            [page, pageSize, searchTerm, statusFilter],
            (error, results) => {
                if (error) return callback(error);

                callback(null, {
                    data: results[0],
                    totalRecords: results[1][0].totalRecords
                });
            }
        );
    },
    getByUserID: (ma_nguoi_dung, page, pageSize, searchTerm, statusFilter, callback) => {
        db.query(
            'CALL sp_get_don_hang_by_userid(?, ?, ?, ?, ?)',
            [ma_nguoi_dung, page, pageSize, searchTerm, statusFilter],
            (error, results) => {
                if (error) return callback(error);

                callback(null, {
                    data: results[0],
                    totalRecords: results[1][0].totalRecords
                });
            }
        );
    },
    getById: (maDonHang, callback) => {
        db.query(
            'CALL sp_get_don_hang_chi_tiet(?)',
            [maDonHang],
            (error, results) => {
                if (error) return callback(error);

                callback(null, {
                    donHang: results[0],
                    chiTiet: results[1]
                });
            }
        );
    },

    updateStatus: (maDonHang, trangThai, callback) => {
        db.query(
            'CALL sp_update_trang_thai_don(?, ?)',
            [maDonHang, trangThai],
            (error, results) => {
                if (error) return callback(error);

                const resultSet = results[0];

                if (resultSet.length && resultSet[0].error_message) {
                    return callback(null, { success: false, message: resultSet[0].error_message });
                }

                if (resultSet.length && resultSet[0].affected_rows > 0) {
                    return callback(null, { success: true });
                }

                return callback(null, { success: false, message: 'Không tìm thấy đơn hàng để cập nhật' });
            }
        );
    },

    updateStatusPayment: (maDonHang, trangThai, callback) => {
        db.query(
            'CALL sp_update_trang_thai_thanh_toan(?, ?)',
            [maDonHang, trangThai],
            (error, results) => {
                if (error) return callback(error);

                callback(null, results[0][0].affected_rows > 0);
            }
        );
    },
    add: (
        {
            ma_don_hang,
            ma_nguoi_dung,
            so_dien_thoai,
            dia_chi_giao,
            thanh_pho_giao,
            quan_huyen_giao,
            phuong_xa_giao,
            quoc_gia_giao,
            phi_giao_hang,
            tong_tien,
            trang_thai_don,
            hinh_thuc_thanh_toan,
            trang_thai_thanh_toan,
            ghi_chu,
            chi_tiet
        },
        callback
    ) => {
        const sql = `CALL sp_add_don_hang(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        db.query(
            sql,
            [
                ma_don_hang, ma_nguoi_dung, so_dien_thoai, dia_chi_giao, thanh_pho_giao, quan_huyen_giao, phuong_xa_giao, quoc_gia_giao,
                phi_giao_hang,
                tong_tien,
                trang_thai_don,
                hinh_thuc_thanh_toan,
                trang_thai_thanh_toan,
                ghi_chu,
                chi_tiet,
            ],
            (err, results) => {
                if (err) return callback(err);
                callback(null, results);
            }
        );
    },
    clearCartByUser: (userId, callback) => {
        const sql = 'DELETE FROM gio_hang WHERE ma_nguoi_dung = ?';
        db.query(sql, [userId], callback);
    },
    getDonHangGanDay: (callback) => {
        const sql = 'CALL sp_get_don_hang_gan_day()';
        db.query(sql, (err, results) => {
            if (err) return callback(err);
            callback(null, results[0]);
        })

    }
}

module.exports = DonHangModel;