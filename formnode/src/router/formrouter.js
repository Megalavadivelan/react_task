const express = require("express");
const router = express.Router();

const formcontroller = require("../controller/formcontroller");

router.post("/create", formcontroller.createdata);
router.get("/get", formcontroller.getdata);

module.exports = router;