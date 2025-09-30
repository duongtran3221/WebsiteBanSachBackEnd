const express = require('express');
const router = express.Router();
const cartController = require('../controllers/giohangController');

router.post('/giohang/add', cartController.addToCart);
router.put('/giohang/update', cartController.updateQuantity);
router.delete('/giohang/remove', cartController.removeFromCart);
router.get('/giohang/details/:ma_nguoi_dung', cartController.getCartDetails);

module.exports = router;
