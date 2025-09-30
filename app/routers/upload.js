const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

router.post('/upload-image/:ma_sach', (req, res) => {
    upload(req, res, function (err) {
        if (err) {
            if (err.code === 'LIMIT_FILE_SIZE') {
                return res.status(400).json({ message: 'File quá lớn, tối đa 5MB' });
            }
            if (err.message === 'Chỉ chấp nhận file ảnh (JPEG, JPG, PNG, GIF)') {
                return res.status(400).json({ message: err.message });
            }
            return res.status(500).json({ message: 'Lỗi khi tải ảnh lên' });
        }

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'Không có file nào được tải lên' });
        }

        const fileNames = req.files.map(file => file.filename);
        
        res.json({
            success: true,
            message: 'Tải nhiều ảnh lên thành công',
            fileNames: fileNames,
            count: req.files.length
        });
    });
});

module.exports = router;