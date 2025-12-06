var express = require("express");
var router = express.Router();
var Product = require("../models/Product");

// Thêm sản phẩm
router.post("/add", async function(req, res) {
    try {
        const { productID, productName, description, price, cateID } = req.body;
        const newProduct = { productID, productName, description, price, cateID };
        await Product.create(newProduct);
        res.status(200).json({ status: true, message: "Thêm sản phẩm thành công" });
    } catch (e) {
        res.status(400).json({ status: false, message: "Thêm thất bại: " + e });
    }
});

// Cập nhật sản phẩm
router.put("/update", async function(req, res) {
    const { id, productName, description, price, cateID } = req.body;
    const item = await Product.findById(id);
    if (item) {
        item.productName = productName || item.productName;
        item.description = description || item.description;
        item.price = price || item.price;
        item.cateID = cateID || item.cateID;
        await item.save();
        res.status(200).json({ status: true, message: "Cập nhật thành công" });
    } else {
        res.status(200).json({ status: false, message: "Không tìm thấy sản phẩm" });
    }
});

// Xóa sản phẩm
router.delete("/delete", async function(req, res) {
    const { id } = req.query;
    const item = await Product.findById(id);
    if (item) {
        await Product.findByIdAndDelete(id);
        res.status(200).json({ status: true, message: "Xóa thành công" });
    } else {
        res.status(200).json({ status: false, message: "Không tìm thấy sản phẩm" });
    }
});

// Lấy toàn bộ sản phẩm
router.get("/all", async function(req, res) {
    const list = await Product.find({});
    res.status(200).json({ status: true, message: "Thành công", data: list });
});

// Lấy sản phẩm theo danh mục
router.get("/by-category", async function(req, res) {
    const { cateID } = req.query;
    const list = await Product.find({ cateID });
    res.status(200).json({ status: true, message: "Thành công", data: list });
});

// Tìm kiếm sản phẩm
router.get("/search", async function(req, res) {
    const { q } = req.query;
    const list = await Product.find({ productName: { $regex: q, $options: "i" } });
    res.status(200).json({ status: true, message: "Thành công", data: list });
});

module.exports = router;
