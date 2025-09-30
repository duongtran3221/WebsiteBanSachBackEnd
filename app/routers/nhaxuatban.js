const express = require('express');
const router = express.Router();
const nhaXuatBanController = require('../controllers/nhaxuatbanController');

router.post('/nhaxuatban/add', nhaXuatBanController.add);
router.put('/nhaxuatban/update', nhaXuatBanController.update);
router.delete('/nhaxuatban/delete/:ma_nxb', nhaXuatBanController.delete);
router.get('/nhaxuatban/getall', nhaXuatBanController.getAll);
router.get('/nhaxuatban/paged', nhaXuatBanController.getByPage);

module.exports = router;
