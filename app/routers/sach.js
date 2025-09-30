const express = require('express');
const router = express.Router();
const sachController = require('../controllers/sachController');

router.post('/sach/add', sachController.add);
router.put('/sach/update', sachController.update);
router.delete('/sach/delete/:ma_sach', sachController.delete);
router.get('/sach/getAll', sachController.getAll);
router.get('/sach/paged', sachController.getSachByPage);
router.get('/sach/getByTheLoai/:tentheloai', sachController.getSachByTheLoai);
router.get('/sach/random10', sachController.getRandom10Sach);
router.get('/sach/get10sachnew', sachController.get10SachNew);
router.get('/sach/getById/:ma_sach', sachController.getSachByID);

module.exports = router;
