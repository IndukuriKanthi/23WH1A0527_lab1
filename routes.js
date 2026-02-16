const express = require("express");
const controller = require("./controller");
const router = express.Router();
router.post("/stu",controller.createStu);
module.exports = router;