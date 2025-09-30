const express = require('express');
const router = express.Router();
const DonHangController = require('../controllers/donhangController');

router.get('/donhang/paged',  DonHangController.getByPage);
router.get('/donhang/getByUserId',  DonHangController.getByUserID);
router.get('/:maDonHang', DonHangController.getById);
router.put('/donhang/:maDonHang/status', DonHangController.updateStatus);
router.put('/donhang/:maDonHang/statuspayment', DonHangController.updatePaymentStatus);
router.post('/donhang/add', DonHangController.add);
router.get('/donhang/getdonhangganday', DonHangController.getDonHangGanDay);
module.exports = router;