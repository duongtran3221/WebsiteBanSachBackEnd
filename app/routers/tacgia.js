const express = require("express");
const router = express.Router();
const controller = require("../controllers/tacgiaController");

router.post("/tacgia/add", controller.add);
router.put("/tacgia/update", controller.update);
router.delete("/tacgia/delete/:id", controller.delete);
router.get("/tacgia/getall", controller.getAll);
router.get("/tacgia/paged", controller.getByPage);

module.exports = router;
