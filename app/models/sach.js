const db = require('../storage/db');
const crypto = require('crypto');

const Sach = {
    add: (data, cb) => {
        const ma_sach = crypto.randomUUID();
        const { tieu_de, ma_nxb, nam_xuat_ban, so_trang, ngon_ngu, mo_ta, anh, giacu, giahientai, so_luong_kho, ma_tac_gia, ma_the_loai } = data;
        db.query("CALL sp_add_sach(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?,?)",
            [ma_sach, tieu_de, ma_nxb, nam_xuat_ban, so_trang, ngon_ngu, mo_ta, anh, giacu, giahientai, so_luong_kho, ma_tac_gia, ma_the_loai], cb);
    },

    update: (data, cb) => {
        const {
            ma_sach, tieu_de, ma_nxb, nam_xuat_ban,
            so_trang, ngon_ngu, mo_ta, anh,
            giacu, giahientai, so_luong_kho,
            ma_tac_gia, ma_the_loai
        } = data;

        db.query(
            "CALL sp_update_sach(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [
                ma_sach, tieu_de, ma_nxb, nam_xuat_ban,
                so_trang, ngon_ngu, mo_ta, anh,
                giacu, giahientai, so_luong_kho,
                ma_tac_gia, ma_the_loai
            ],
            cb
        );
    },

    delete: (ma_sach, cb) => {
        db.query("CALL sp_delete_sach(?)", [ma_sach], cb);
    },

    getAll: (cb) => {
        db.query("CALL sp_get_all_sach()", cb);
    },

    getByPage: (page, pageSize, searchTerm, callback) => {
        db.query("CALL sp_get_sach_by_page(?, ?, ?)", [page, pageSize, searchTerm], (err, result) => {
            if (err) return callback(err);
            const data = result[0];
            const totalRecords = result[1][0].totalRecords;
            callback(null, data, totalRecords);
        });
    },
    getSachByTheLoai: (tentheloai, page, pageSize, callback) => {
        db.query(
            'CALL sp_get_sach_by_the_loai_paging(?, ?, ?)',
            [tentheloai, page, pageSize],
            (err, result) => {
                if (err) {
                    return callback(err);
                }

                const data = result[0];
                const total = result[1][0]?.totalRecords || 0;

                callback(null, { data, total });
            }
        );
    },
    getRandom10Sach: (callback) => {
        db.query('CALL sp_get_random_10_sach()', (err, result) => {
            if (err) {
                return callback(err);
            }
            const data = result[0];
            callback(null, data);
        });
    },
    get10SachNew: (callback) => {
        db.query('CALL sp_get_10_sach_new()', (err, result) => {
            if (err) {
                return callback(err);
            }
            const data = result[0];
            callback(null, data);
        });
    },
    getSachByID: (ma_sach, callback) => {
        db.query('CALL sp_get_sach_by_id(?)', [ma_sach], (err, result) => {
            if (err) {
                return callback(err);
            }
            const data = result[0];
            callback(null, data);
        });
    }
}

module.exports = Sach;
