const db = require('../storage/db');
const crypto = require('crypto');

const NguoiDung = {
    dangKy: (ho, ten, email, phone, password, callback) => {
        const query = 'CALL sp_dang_ky_nguoi_dung(?, ?, ?, ?, ?, @p_success, @p_message); SELECT @p_success AS success, @p_message AS message;';
        db.query(query, [ho, ten, email, phone, password], (err, results) => {
            if (err) return callback(err);
            const output = results[1][0];
            callback(null, {
                success: !!output.success,
                message: output.message
            });
        });
    },

    update: (data, callback) => {
        const { ma_nguoi_dung, ho, ten, email, dia_chi, thanh_pho, tinh, quoc_gia} = data;

        db.query(
            'CALL sp_update_nguoi_dung(?, ?, ?, ?, ?, ?, ?, ?)',
            [ma_nguoi_dung, ho, ten, email, dia_chi, thanh_pho, tinh, quoc_gia],
            callback
        );
    },

    delete: (ma_nguoi_dung, callback) => {
        db.query('CALL sp_delete_nguoi_dung(?)', [ma_nguoi_dung], callback);
    },

    getAll: (callback) => {
        db.query('CALL sp_get_all_nguoi_dung()', callback);
    },

    getByPage: (page, pageSize, searchTerm, callback) => {
        db.query('CALL sp_get_nguoi_dung_paged(?, ? , ?)', [page, pageSize, searchTerm], (err, result) => {
            if (err) {
                return callback(err);
            }
            const data = result[0];
            const totalRecords = result[1][0].total;
            callback(null, data, totalRecords);
        });
    },
    getById: (manguoidung, callback) => {
        db.query('CALL sp_get_nguoi_dung_by_id(?)', [manguoidung], (err, result) => {
            if (err) {
                return callback(err)
            }
            const data = result[0][0];
            callback(null, data)
        });
    },
    authenticate: (data, callback) => {
        const { so_dien_thoai, mat_khau_hash } = data;

        db.query(
            'CALL check_authentication(?, ?)', [so_dien_thoai, mat_khau_hash], (err, result) => {
                if (err) {
                    return callback(err)
                }
                callback(null, result)
            }
        )
    }
};

module.exports = NguoiDung;