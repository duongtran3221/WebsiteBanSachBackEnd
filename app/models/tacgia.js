const db = require("../storage/db");
const crypto = require('crypto');

const TacGia = {
    add: (data, cb) => {
        const ma_tac_gia = crypto.randomUUID();
        const { ten_tac_gia, tieu_su, ngay_sinh, quoc_tich } = data;
        db.query("CALL sp_add_tac_gia(?, ?, ?, ?, ?)", [ma_tac_gia, ten_tac_gia, tieu_su, ngay_sinh, quoc_tich], cb);
    },

    update: (data, cb) => {
        const { ma_tac_gia, ten_tac_gia, tieu_su, ngay_sinh, quoc_tich } = data;
        db.query("CALL sp_update_tac_gia(?, ?, ?, ?, ?)", [ma_tac_gia, ten_tac_gia, tieu_su, ngay_sinh, quoc_tich], cb);
    },

    delete: (ma_tac_gia, cb) => {
        db.query("CALL sp_delete_tac_gia(?)", [ma_tac_gia], cb);
    },

    getAll: (cb) => {
        db.query("SELECT * FROM tac_gia", cb);
    },

    getByPage: (page, pageSize,searchTerm, cb) => {
        db.query("CALL sp_get_tac_gia_by_page(?, ?, ?)", [page, pageSize,searchTerm], (err, results) => {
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

module.exports = TacGia;
