const NhaXuatBan = require('../models/nhaxuatban');


exports.add = (req, res) => {
    NhaXuatBan.add(req.body, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi thêm nhà xuất bản', error: err });
        res.json({ message: 'Thêm nhà xuất bản thành công', result });
    });
};

exports.update = (req, res) => {
    NhaXuatBan.update(req.body, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi cập nhật nhà xuất bản', error: err });
        res.json({ message: 'Cập nhật nhà xuất bản thành công', result });
    });
};

exports.delete = (req, res) => {
    NhaXuatBan.delete(req.params.ma_nxb, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi xóa nhà xuất bản', error: err });
        res.json({ message: 'Xóa nhà xuất bản thành công', result });
    });
};

exports.getAll = (req, res) => {
    NhaXuatBan.getAll((err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi lấy tất cả nhà xuất bản', error: err });
        res.json(result);
    });
};


exports.getByPage = (req, res) => {
    const { page = 1, pageSize = 10 , searchTerm = ''} = req.query;
    NhaXuatBan.getByPage(parseInt(page), parseInt(pageSize),searchTerm, (err, data, totalRecords) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi lấy nhà xuất bản theo trang', error: err });

        res.json({
            data,
            totalRecords
        });
    });
};
