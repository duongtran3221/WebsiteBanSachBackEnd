const express = require('express');
const router = express.Router();
const controller = require('../controllers/danhgiaController');

router.get('/danhgia/getall', controller.getAll);
router.post('/danhgia/add', controller.add);
router.put('/danhgia/update', controller.update);
router.delete('/danhgia/delete/:id', controller.delete);
router.get('/danhgia/paged', controller.getByPage);
router.get('/danhgia/sach/:ma_sach', controller.getBySach);
router.get('/danhgia/user/:ma_nguoi_dung', controller.getByUser);

module.exports = router;