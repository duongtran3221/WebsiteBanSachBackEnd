const express = require('express');
const router = express.Router();
const nguoiDungController = require('../controllers/nguoidungController');

router.post('/nguoidung/register', nguoiDungController.register);
router.put('/nguoidung/update/:ma_nguoi_dung', nguoiDungController.update);
router.delete('/nguoidung/:ma_nguoi_dung', nguoiDungController.delete);
router.get('/nguoidung/getById/:manguoidung', nguoiDungController.getById);
router.get('/nguoidung/getall', nguoiDungController.getAll);
router.get('/nguoidung/paged', nguoiDungController.getByPage);
router.post('/nguoidung/login', nguoiDungController.login);

module.exports = router;