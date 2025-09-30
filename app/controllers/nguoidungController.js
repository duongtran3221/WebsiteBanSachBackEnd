const NguoiDung = require('../models/nguoidung');

const nguoiDungController = {
    register: (req, res) => {
        const { firstName, lastName, email, phone, password, confirmPassword } = req.body;

        if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
            return res.status(400).json({ success: false, message: 'Vui lòng nhập đầy đủ thông tin' });
        }
        if (password !== confirmPassword) {
            return res.status(400).json({ success: false, message: 'Mật khẩu không khớp' });
        }

        NguoiDung.dangKy(firstName, lastName, email, phone, password, (err, result) => {
            if (err) {
                console.error('Lỗi DB khi đăng ký:', err);
                return res.status(500).json({ success: false, message: 'Lỗi hệ thống' });
            }
            if (result.success) {
                res.json({ success: true, message: result.message });
            } else {
                res.status(400).json({ success: false, message: result.message });
            }
        });
    },

    update: (req, res) => {
        const { ma_nguoi_dung } = req.params;
        const userData = { ...req.body, ma_nguoi_dung };
        NguoiDung.update(userData, (err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Lỗi khi cập nhật người dùng',
                    error: err
                });
            }
            res.status(200).json({
                success: true,
                message: 'Cập nhật người dùng thành công',
                data: results[0]
            });
        });
    },

    delete: (req, res) => {
        const { ma_nguoi_dung } = req.params;
        NguoiDung.delete(ma_nguoi_dung, (err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Lỗi khi xóa người dùng',
                    error: err
                });
            }
            res.status(200).json({
                success: true,
                message: 'Xóa người dùng thành công',
                affectedRows: results.affectedRows
            });
        });
    },

    getAll: (req, res) => {
        NguoiDung.getAll((err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Lỗi khi lấy danh sách người dùng',
                    error: err
                });
            }
            res.status(200).json({
                success: true,
                data: results[0]
            });
        });
    },

    getByPage: (req, res) => {
        const { page = 1, pageSize = 10, searchTerm = '' } = req.query;
        NguoiDung.getByPage(parseInt(page), parseInt(pageSize), searchTerm, (err, data, totalRecords) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Lỗi khi lấy danh sách phân trang',
                    error: err
                });
            }
            res.status(200).json({
                data,
                totalRecords
            });
        });
    },
    getById: (req, res) => {
        const { manguoidung } = req.params;

        NguoiDung.getById(manguoidung, (err, data) => {
            if (err) {
                return res.status(500).json({
                    message: "Lỗi khi lấy người dùng theo id",
                    error: err
                })
            }
            res.json({
                data
            })
        })
    },

    login: (req, res) => {
        const { so_dien_thoai, mat_khau_hash } = req.body;

        NguoiDung.authenticate({ so_dien_thoai, mat_khau_hash }, (err, results) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Lỗi máy chủ khi xác thực',
                    error: err
                });
            }

            const userList = results[0];

            if (userList?.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: 'Sai số điện thoại hoặc mật khẩu',
                });
            }

            const user = userList?.[0];

            return res.status(200).json({
                success: true,
                message: 'Đăng nhập thành công',
                data: {
                    ma_nguoi_dung: user?.ma_nguoi_dung,
                }
            });
        });
    }
};

module.exports = nguoiDungController;