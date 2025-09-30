const express = require('express');
const router = express.Router();
const thongKeController = require('../controllers/thongkeController');

router.get('/thongke/homnay', thongKeController.getThongKeHomNay);
router.get('/thongke/bestsellbook', thongKeController.getBestSellingBooks);

module.exports = router;
