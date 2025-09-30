const TacGia = require("../models/tacgia");

exports.add = (req, res) => {
    TacGia.add(req.body, (err, result) => {
        if (err) return res.status(500).json({ message: "Lỗi thêm", error: err });
        res.json({ message: "Thêm thành công", result });
    });
};

exports.update = (req, res) => {
    TacGia.update(req.body, (err, result) => {
        if (err) return res.status(500).json({ message: "Lỗi cập nhật", error: err });
        res.json({ message: "Cập nhật thành công", result });
    });
};

exports.delete = (req, res) => {
    TacGia.delete(req.params.id, (err, result) => {
        if (err) return res.status(500).json({ message: "Lỗi xóa", error: err });
        res.json({ message: "Xóa thành công", result });
    });
};

exports.getAll = (req, res) => {
    TacGia.getAll((err, rows) => {
        if (err) return res.status(500).json({ message: "Lỗi lấy danh sách", error: err });
        res.json({ result: rows });
    });
};

exports.getByPage = (req, res) => {
    const {page = 1,pageSize = 10,searchTerm = ''} = req.query;
    TacGia.getByPage(parseInt(page), parseInt(pageSize),searchTerm, (err, result) => {
        if (err) {
            return res.status(500).json({ 
                message: "Lỗi phân trang", 
                error: err 
            });
        }

        res.json({
            totalRecords: result.totalRecords,
            data: result.data
        });
    });
};

