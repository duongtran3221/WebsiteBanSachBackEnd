const db = require('../storage/db');

const ThongKe = {

  layThongKeHomNay: (callback) => {
    db.query('CALL sp_thong_ke_hom_nay()', (err, results) => {
      if (err) return callback(err);

      const data = {
        don_hang_hom_nay: results[0][0].don_hang_hom_nay,
        san_pham_da_ban: results[1][0].san_pham_da_ban,
        doanh_thu_hom_nay: results[2][0].doanh_thu_hom_nay,
        phan_hoi_moi: results[3][0].phan_hoi_moi,
      };

      callback(null, data);
    });
  },
  getBestSellingBooks: (limit, callback) => {
        const query = `CALL sp_sach_ban_chay(?)`;
        db.query(query, [limit], (err, results) => {
            if (err) {
                return callback(err, null);
            }
            callback(null, results[0]);
        });
    }

}

module.exports = ThongKe;