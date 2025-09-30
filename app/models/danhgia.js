const db = require('../storage/db');
const crypto = require('crypto');

const DanhGia = {
    getAll(callback) {
        db.query('CALL sp_get_all_danh_gia()', (err, results) => {
            if (err) return callback(err, null);
            callback(null, results[0]);
        });
    },

    add(data, callback) {
        const ma_danh_gia = crypto.randomUUID();
        const { ma_sach, ma_nguoi_dung, diem_danh_gia, binh_luan } = data;
        db.query('CALL sp_add_danh_gia(?, ?, ?, ?, ?)',
            [ma_danh_gia, ma_sach, ma_nguoi_dung, diem_danh_gia, binh_luan],
            (err, result) => {
                if (err) return callback(err, null);
                callback(null, { message: 'Thêm đánh giá thành công' });
            });
    },

    update(data, callback) {
        db.query('CALL sp_update_danh_gia(?, ?, ?)',
            [data.ma_danh_gia, data.diem_danh_gia, data.binh_luan],
            (err, result) => {
                if (err) return callback(err, null);
                callback(null, { message: 'Cập nhật đánh giá thành công' });
            });
    },

    delete(ma_danh_gia, callback) {
        db.query('CALL sp_delete_danh_gia(?)',
            [ma_danh_gia],
            (err, result) => {
                if (err) return callback(err, null);
                callback(null, { message: 'Xóa đánh giá thành công' });
            });
    },

    getByPage(page, pageSize, searchTerm, callback) {
        db.query('CALL sp_danh_gia_phan_trang_tim_kiem(?, ?, ?)',
            [page, pageSize, searchTerm],
            (err, results) => {
                if (err) return callback(err);

                callback(null, {
                    data: results[0],
                    totalRecords: results[1][0].totalRecords
                });
            });
    },

    getBySach(ma_sach, callback) {
        db.query('CALL sp_get_danh_gia_by_sach(?)',
            [ma_sach],
            (err, results) => {
                if (err) return callback(err, null);
                const danhGiaList = results[0];
                const thongKe = results[1][0]; // Chỉ có 1 dòng thống kê
                callback(null, { danh_sach: danhGiaList, thong_ke: thongKe });
            }
        );
    }
    ,

    getByUser(ma_nguoi_dung, callback) {
        db.query('CALL sp_get_danh_gia_by_user(?)',
            [ma_nguoi_dung],
            (err, results) => {
                if (err) return callback(err, null);
                callback(null, results[0]);
            });
    }
};

module.exports = DanhGia;