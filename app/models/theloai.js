const db = require('../storage/db');

const Theloai = {
    getAll(callback) {
        db.query('CALL sp_get_all_the_loai()', (err, results) => {
            if (err) return callback(err, null);
            callback(null, results[0]);
        });
    },

    add(data, callback) {
        db.query('CALL sp_add_the_loai(?, ?, ?)', [data.ma_the_loai, data.ten_the_loai, data.mo_ta], (err, result) => {
            if (err) return callback(err, null);
            callback(null, { message: 'Thêm thành công' });
        });
    },

    update(data, callback) {
        db.query('CALL sp_update_the_loai(?, ?, ?)', [data.ma_the_loai, data.ten_the_loai, data.mo_ta], (err, result) => {
            if (err) return callback(err, null);
            callback(null, { message: 'Cập nhật thành công' });
        });
    },

    delete(ma_the_loai, callback) {
        db.query('CALL sp_delete_the_loai(?)', [ma_the_loai], (err, result) => {
            if (err) return callback(err, null);
            callback(null, { message: 'Xoá thành công' });
        });
    },

    getByPage: (page, pageSize,searchTerm, cb) => {
        db.query("CALL sp_the_loai_phan_trang_tim_kiem(?, ?, ?)", [page, pageSize, searchTerm], (err, results) => {
            if (err) return cb(err);
            
            const data = results[0];      
            const totalRecords = results[1][0].totalRecords;
            
            cb(null, {
                data,
                totalRecords
            });
        });
    }
};

module.exports = Theloai;
