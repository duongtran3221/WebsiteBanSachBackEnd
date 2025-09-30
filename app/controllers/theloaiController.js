const Theloai = require('../models/theloai');

exports.getAll = (req, res) => {
    Theloai.getAll((err, data) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi lấy thể loại', error: err });
        res.json({ result: data });
    });
};

exports.add = (req, res) => {
    Theloai.add(req.body, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi thêm thể loại', error: err });
        res.json(result);
    });
};

exports.update = (req, res) => {
    Theloai.update(req.body, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi cập nhật', error: err });
        res.json(result);
    });
};

exports.delete = (req, res) => {
    const ma_the_loai = req.params.id;
    Theloai.delete(ma_the_loai, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi xoá', error: err });
        res.json(result);
    });
};

exports.getByPage = (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.size) || 10;
    const searchTerm = req.query.search || '';
    Theloai.getByPage(page, pageSize, searchTerm,(err, result) => {
        if (err) {
            return res.status(500).json({ 
                message: "Lỗi phân trang", 
                error: err 
            });
        }

        res.json({
            page,
            pageSize,
            totalRecords: result.totalRecords,
            data: result.data
        });
    });
};