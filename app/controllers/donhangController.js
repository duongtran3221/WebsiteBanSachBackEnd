// controllers/donhang.js
const DonHangModel = require('../models/donhang');

const DonHangController = {
    getByPage: (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const pageSize = parseInt(req.query.pageSize) || 10;
            const searchTerm = req.query.search || '';
            const statusFilter = req.query.status || '';

            DonHangModel.getByPage(
                page,
                pageSize,
                searchTerm,
                statusFilter,
                (error, result) => {
                    if (error) {
                        console.error('Error getting orders:', error);
                        return res.status(500).json({
                            success: false,
                            message: 'Lỗi khi lấy danh sách đơn hàng'
                        });
                    }

                    res.json({
                        success: true,
                        data: result.data,
                        pagination: {
                            page,
                            pageSize,
                            totalItems: result.totalRecords
                        }
                    });
                }
            );
        } catch (error) {
            console.error('Error in getByPage controller:', error);
            res.status(500).json({
                success: false,
                message: 'Lỗi hệ thống'
            });
        }
    },
    getByUserID: (req, res) => {
        try {
            const ma_nguoi_dung = req.query.ma_nguoi_dung || '';
            const page = parseInt(req.query.page) || 1;
            const pageSize = parseInt(req.query.pageSize) || 10;
            const searchTerm = req.query.search || '';
            const statusFilter = req.query.status || '';

            DonHangModel.getByUserID(
                ma_nguoi_dung,
                page,
                pageSize,
                searchTerm,
                statusFilter,
                (error, result) => {
                    if (error) {
                        console.error('Error getting orders:', error);
                        return res.status(500).json({
                            success: false,
                            message: 'Lỗi khi lấy danh sách đơn hàng'
                        });
                    }

                    res.json({
                        success: true,
                        data: result.data,
                        pagination: {
                            page,
                            pageSize,
                            totalItems: result.totalRecords
                        }
                    });
                }
            );
        } catch (error) {
            console.error('Error in getByPage controller:', error);
            res.status(500).json({
                success: false,
                message: 'Lỗi hệ thống'
            });
        }
    },
    getById: (req, res) => {
        try {
            const { maDonHang } = req.params;
            DonHangModel.getById(maDonHang, (error, result) => {
                if (error) {
                    console.error('Error getting order details:', error);
                    return res.status(500).json({
                        success: false,
                        message: 'Lỗi khi lấy thông tin đơn hàng'
                    });
                }

                if (!result.donHang) {
                    return res.status(404).json({
                        success: false,
                        message: 'Không tìm thấy đơn hàng'
                    });
                }

                res.json({
                    success: true,
                    donhang: result.donHang,
                    chi_tiet: result.chiTiet
                });
            });
        } catch (error) {
            console.error('Error in getById controller:', error);
            res.status(500).json({
                success: false,
                message: 'Lỗi hệ thống'
            });
        }
    },

    updateStatus: (req, res) => {
        try {
            const { maDonHang } = req.params;
            const { trangThai } = req.body;

            const validStatuses = ['cho_xu_ly', 'dang_xu_ly', 'dang_giao', 'da_giao', 'da_huy'];
            if (!validStatuses.includes(trangThai)) {
                return res.status(400).json({
                    success: false,
                    message: 'Trạng thái không hợp lệ'
                });
            }

            DonHangModel.updateStatus(maDonHang, trangThai, (error, result) => {
                if (error) {
                    console.error('Error updating order status:', error);
                    return res.status(500).json({
                        success: false,
                        message: 'Lỗi khi cập nhật trạng thái đơn hàng'
                    });
                }

                if (!result.success) {
                    return res.status(400).json({
                        success: false,
                        message: result.message || 'Không thể cập nhật trạng thái'
                    });
                }

                return res.json({
                    success: true,
                    message: 'Cập nhật trạng thái thành công'
                });
            });
        } catch (error) {
            console.error('Error in updateStatus controller:', error);
            res.status(500).json({
                success: false,
                message: 'Lỗi hệ thống'
            });
        }
    }
    ,
    updatePaymentStatus: (req, res) => {
        try {
            const { maDonHang } = req.params;
            const { trangThaiThanhToan } = req.body;

            const validStatuses = ['cho_thanh_toan', 'da_thanh_toan', 'that_bai', 'hoan_tien'];
            if (!validStatuses.includes(trangThaiThanhToan)) {
                return res.status(400).json({
                    success: false,
                    message: 'Trạng thái thanh toán không hợp lệ'
                });
            }

            DonHangModel.updateStatusPayment(maDonHang, trangThaiThanhToan, (error, success) => {
                if (error) {
                    console.error('Error updating payment status:', error);
                    return res.status(500).json({
                        success: false,
                        message: 'Lỗi khi cập nhật trạng thái thanh toán'
                    });
                }

                if (!success) {
                    return res.status(404).json({
                        success: false,
                        message: 'Không tìm thấy đơn hàng để cập nhật'
                    });
                }

                res.json({
                    success: true,
                    message: 'Cập nhật trạng thái thanh toán thành công'
                });
            });
        } catch (error) {
            console.error('Error in updatePaymentStatus controller:', error);
            res.status(500).json({
                success: false,
                message: 'Lỗi hệ thống'
            });
        }
    }
    ,
    add: (req, res) => {
        const orderData = {
            ma_don_hang: req.body.ma_don_hang,
            ma_nguoi_dung: req.body.ma_nguoi_dung,
            so_dien_thoai: req.body.so_dien_thoai,
            dia_chi_giao: req.body.dia_chi_giao,
            thanh_pho_giao: req.body.thanh_pho_giao,
            quan_huyen_giao: req.body.quan_huyen_giao,
            phuong_xa_giao: req.body.phuong_xa_giao,
            quoc_gia_giao: req.body.quoc_gia_giao,
            phi_giao_hang: req.body.phi_giao_hang,
            tong_tien: req.body.tong_tien,
            trang_thai_don: req.body.trang_thai_don,
            hinh_thuc_thanh_toan: req.body.hinh_thuc_thanh_toan,
            trang_thai_thanh_toan: req.body.trang_thai_thanh_toan,
            ghi_chu: req.body.ghi_chu,
            chi_tiet: JSON.stringify(req.body.chi_tiet),
        };

        DonHangModel.add(orderData, (err, result) => {
            if (err) {
                console.error('Error adding order:', err);
                return res.status(500).json({ success: false, message: 'Lỗi khi thêm đơn hàng' });
            }

            DonHangModel.clearCartByUser(orderData.ma_nguoi_dung, (err2) => {
                if (err2) {
                    console.error('Lỗi khi xóa giỏ hàng:', err2);
                    return res.status(200).json({
                        success: true,
                        message: 'Đơn hàng đã tạo, nhưng không xóa được giỏ hàng'
                    });
                }

                res.json({ success: true, message: 'Thêm đơn hàng và xóa giỏ hàng thành công' });
            });
        });
    },
    getDonHangGanDay: (req, res) => {
        DonHangModel.getDonHangGanDay((err, data) => {
            if (err) {
                return res.status(500).json({ message: 'Lỗi truy vấn', error: err });
            }
            res.status(200).json(data);
        });
    }

};

module.exports = DonHangController;