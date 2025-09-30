const db = require('../storage/db');
const crypto = require('crypto');

const NhaXuatBan = {
    add: (data, callback) => {
        const ma_nxb = crypto.randomUUID();
        const { ten_nxb, dia_chi, so_dien_thoai } = data;
        db.query('CALL sp_add_nha_xuat_ban(?,?, ?, ?)', [ma_nxb,ten_nxb, dia_chi, so_dien_thoai], callback);
    },

    update: (data, callback) => {
        const { ma_nxb, ten_nxb, dia_chi, so_dien_thoai } = data;
        db.query('CALL sp_update_nha_xuat_ban(?, ?, ?, ?)', [ma_nxb, ten_nxb, dia_chi, so_dien_thoai], callback);
    },

    delete: (ma_nxb, callback) => {
        db.query('CALL sp_delete_nha_xuat_ban(?)', [ma_nxb], callback);
    },

    getAll: (callback) => {
        db.query('CALL sp_get_all_nha_xuat_ban()', callback);
    },

    getByPage: (page, pageSize,searchTerm, callback) => {
        db.query('CALL sp_get_nha_xuat_ban_by_page(?, ?, ?)', [page, pageSize, searchTerm], (err, result) => {
            if (err) {
                return callback(err);
            }
            const data = result[0];
            const totalRecords = result[1][0].totalRecords;
            callback(null, data, totalRecords);
        });
    }
};

module.exports = NhaXuatBan;
