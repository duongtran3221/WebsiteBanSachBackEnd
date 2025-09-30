const express = require('express');
const router = express.Router();
const controller = require('../controllers/theloaiController');

router.get('/theloai/getall', controller.getAll);
router.post('/theloai/add', controller.add);
router.put('/theloai/update', controller.update);
router.delete('/theloai/delete/:id', controller.delete);
router.get('/theloai/paged', controller.getByPage);

module.exports = router;
