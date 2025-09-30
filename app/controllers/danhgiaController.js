const DanhGia = require('../models/danhgia');

exports.getAll = (req, res) => {
    DanhGia.getAll((err, data) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi lấy danh sách đánh giá', error: err });
        res.json({ result: data });
    });
};

exports.add = (req, res) => {
    
    if (!req.body.diem_danh_gia || req.body.diem_danh_gia < 1 || req.body.diem_danh_gia > 5) {
        return res.status(400).json({ message: 'Điểm đánh giá phải từ 1 đến 5' });
    }

    DanhGia.add(req.body, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi thêm đánh giá', error: err });
        res.json(result);
    });
};

exports.update = (req, res) => {
    
    if (req.body.diem_danh_gia && (req.body.diem_danh_gia < 1 || req.body.diem_danh_gia > 5)) {
        return res.status(400).json({ message: 'Điểm đánh giá phải từ 1 đến 5' });
    }

    DanhGia.update(req.body, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi cập nhật đánh giá', error: err });
        res.json(result);
    });
};

exports.delete = (req, res) => {
    const ma_danh_gia = req.params.id;
    DanhGia.delete(ma_danh_gia, (err, result) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi xóa đánh giá', error: err });
        res.json(result);
    });
};

exports.getByPage = (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.size) || 10;
    const searchTerm = req.query.search || '';

    DanhGia.getByPage(page, pageSize, searchTerm, (err, result) => {
        if (err) {
            return res.status(500).json({ 
                message: "Lỗi phân trang đánh giá", 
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

exports.getBySach = (req, res) => {
    const ma_sach = req.params.ma_sach;
    DanhGia.getBySach(ma_sach, (err, data) => {
        if (err) {
            return res.status(500).json({ message: 'Lỗi khi lấy đánh giá sách', error: err });
        }
        res.json(data);
    });
};


exports.getByUser = (req, res) => {
    const ma_nguoi_dung = req.params.ma_nguoi_dung;
    DanhGia.getByUser(ma_nguoi_dung, (err, data) => {
        if (err) return res.status(500).json({ message: 'Lỗi khi lấy đánh giá người dùng', error: err });
        res.json({ result: data });
    });
};