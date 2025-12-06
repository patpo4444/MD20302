var express = require("express");
var router = express.Router();
var Bill = require("../models/Bill");

// Thêm hóa đơn
router.post("/add", async function(req, res) {
    try {
        const { billID, email, total } = req.body;
        const newBill = { billID, email, total };
        await Bill.create(newBill);
        res.status(200).json({ status: true, message: "Thêm hóa đơn thành công" });
    } catch (e) {
        res.status(400).json({ status: false, message: "Thêm thất bại: " + e });
    }
});

// Lấy danh sách hóa đơn theo email
router.get("/by-email", async function(req, res) {
    const { email } = req.query;
    const list = await Bill.find({ email });
    res.status(200).json({ status: true, message: "Thành công", data: list });
});

module.exports = router;
