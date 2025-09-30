const Sach = require('../models/sach');

exports.add = (req, res) => {
    const { tieu_de, ma_nxb, nam_xuat_ban, so_trang, ngon_ngu, mo_ta, anh, giacu, giahientai, so_luong_kho, ma_tac_gia, ma_the_loai } = req.body;
    Sach.add({ tieu_de, ma_nxb, nam_xuat_ban, so_trang, ngon_ngu, mo_ta, anh, giacu, giahientai, so_luong_kho, ma_tac_gia, ma_the_loai }, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi thêm sách', error: err });
        res.json(result[0]);
    });
};

exports.update = (req, res) => {
    const {
        ma_sach, tieu_de, ma_nxb, nam_xuat_ban,
        so_trang, ngon_ngu, mo_ta, anh,
        giacu, giahientai, so_luong_kho,
        ma_tac_gia, ma_the_loai
    } = req.body;

    Sach.update({
        ma_sach, tieu_de, ma_nxb, nam_xuat_ban,
        so_trang, ngon_ngu, mo_ta, anh,
        giacu, giahientai, so_luong_kho,
        ma_tac_gia, ma_the_loai
    }, (err, result) => {
        if (err)
            return res.status(500).json({ message: 'Lỗi khi cập nhật sách', error: err });
        res.json(result);
    });
};


exports.delete = (req, res) => {
    const { ma_sach } = req.params;
    Sach.delete(ma_sach, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi xóa sách', error: err });
        res.json(result);
    });
};

exports.getAll = (req, res) => {
    Sach.getAll((err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi lấy tất cả sách', error: err });
        res.json(result);
    });
};

exports.getSachByPage = (req, res) => {
    const { page = 1, pageSize = 10, searchTerm = '' } = req.query;

    Sach.getByPage(parseInt(page), parseInt(pageSize), searchTerm, (err, data, totalRecords) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi lấy sách theo trang', error: err });

        res.json({
            data,
            totalRecords
        });
    });
};

exports.getSachByTheLoai = (req, res) => {
    const { tentheloai } = req.params;
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;

    Sach.getSachByTheLoai(tentheloai, page, pageSize, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Lỗi khi lấy sách theo thể loại",
                error: err
            });
        }

        res.json({
            success: true,
            totalRecords: result.total,
            data: result.data
        });
    });
};


exports.getRandom10Sach = (req, res) => {
    Sach.getRandom10Sach((err, data) => {
        if (err) {
            return res.json({
                message: "Lỗi khi lấy 10 sách ngẫu nhiên",
                error: err
            });
        }
        res.json({ data });
    });
};
exports.get10SachNew = (req, res) => {
    Sach.get10SachNew((err, data) => {
        if (err) {
            return res.json({
                message: "Lỗi khi lấy 10 sách mới",
                error: err
            });
        }
        res.json({ data });
    });
};

exports.getSachByID = (req, res) => {
    const { ma_sach } = req.params;
    Sach.getSachByID((ma_sach), (err, data) => {
        if (err) {
            return res.json({
                message: "Lỗi khi lấy sách",
                error: err
            });
        }
        res.json({ data });
    })
}