var express = require("express");
var router = express.Router();
var Category = require("../models/Category");

// Thêm danh mục mới
// POST: localhost:3000/category/add
router.post("/add", async function(req, res) {
    try {
        const { cateID, cateName, parentID } = req.body;
        const newCate = { cateID, cateName, parentID };
        await Category.create(newCate);
        res.status(200).json({ status: true, message: "Thêm danh mục thành công" });
    } catch (e) {
        res.status(400).json({ status: false, message: "Thêm thất bại: " + e });
    }
});

// Cập nhật danh mục
// PUT: localhost:3000/category/update
router.put("/update", async function(req, res) {
    const { id, cateName, parentID } = req.body;
    const item = await Category.findById(id);
    if (item) {
        item.cateName = cateName || item.cateName;
        item.parentID = parentID || item.parentID;
        await item.save();
        res.status(200).json({ status: true, message: "Cập nhật thành công" });
    } else {
        res.status(200).json({ status: false, message: "Không tìm thấy danh mục" });
    }
});

// Xóa danh mục
// DELETE: localhost:3000/category/delete?id=abcd
router.delete("/delete", async function(req, res) {
    const { id } = req.query;
    const item = await Category.findById(id);
    if (item) {
        await Category.findByIdAndDelete(id);
        res.status(200).json({ status: true, message: "Xóa thành công" });
    } else {
        res.status(200).json({ status: false, message: "Không tìm thấy danh mục" });
    }
});

// Lấy toàn bộ danh mục
// GET: localhost:3000/category/all
router.get("/all", async function(req, res) {
    const list = await Category.find({});
    res.status(200).json({ status: true, message: "Thành công", data: list });
});

module.exports = router;
