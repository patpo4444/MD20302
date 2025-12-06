var express = require("express");
var router = express.Router();
var Account = require("../models/Account");

// Thêm tài khoản mới
// POST: localhost:3000/account/add
router.post("/add", async function(req, res) {
    try {
        const { email, password, fullName } = req.body;
        const newAcc = { email, password, fullName };
        await Account.create(newAcc);
        res.status(200).json({ status: true, message: "Thêm tài khoản thành công" });
    } catch (e) {
        res.status(400).json({ status: false, message: "Thêm thất bại: " + e });
    }
});

// Cập nhật tài khoản
// PUT: localhost:3000/account/update
router.put("/update", async function(req, res) {
    const { id, email, password, fullName } = req.body;
    const item = await Account.findById(id);
    if (item) {
        item.email = email || item.email;
        item.password = password || item.password;
        item.fullName = fullName || item.fullName;
        await item.save();
        res.status(200).json({ status: true, message: "Cập nhật thành công" });
    } else {
        res.status(200).json({ status: false, message: "Không tìm thấy tài khoản" });
    }
});

// Xóa tài khoản
// DELETE: localhost:3000/account/delete?id=abcd
router.delete("/delete", async function(req, res) {
    const { id } = req.query;
    const item = await Account.findById(id);
    if (item) {
        await Account.findByIdAndDelete(id);
        res.status(200).json({ status: true, message: "Xóa thành công" });
    } else {
        res.status(200).json({ status: false, message: "Không tìm thấy tài khoản" });
    }
});

// Lấy toàn bộ tài khoản
// GET: localhost:3000/account/all
router.get("/all", async function(req, res) {
    const list = await Account.find({});
    res.status(200).json({ status: true, message: "Thành công", data: list });
});

// Lấy tài khoản theo email
// GET: localhost:3000/account/by-email?email=huy@example.com
router.get("/by-email", async function(req, res) {
    const { email } = req.query;
    const item = await Account.findOne({ email });
    if (item) {
        res.status(200).json({ status: true, message: "Thành công", data: item });
    } else {
        res.status(200).json({ status: false, message: "Không tìm thấy tài khoản" });
    }
});

module.exports = router;
