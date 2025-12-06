var express = require("express");
var router = express.Router();
var categoryRouter = require("../models/category");


//api
//POST: them, PUT: cap nhap, DELETE: xoa, GET: lay
//them 1 danh muc moi
//localhost:3000/category/add-category
router.post("/add-category", async function(req, res){
    try{
    //lay du lieu user truyen len
    const {cateName, parentID}= req.body;
    // tao object de lu du lieu
    const newCate = {cateName, parentID};
    // luu
    await categoryRouter.create(newCate);

    res.status(200).json({status: true, message: "Thành công"});
} catch (e) {
    res.status(400).json({status: false, message: "khôngThành công" +e});
}
});
router.put("/update-category", async function (req, res) {
    const { ID, cateName, parentID } = req.body;
    
    const item = await categoryRouter.findById(ID);
    
    if(item){
        //update
        item.cateName = cateName ? cateName : item.cateName;
        item.parentID = parentID ? parentID : item.parentID;
        await item.save();

        res.status(200).json({status: true, message: "cập nhập thành công"});

    }else{
        res.status(200).json({status: false, message:"không tìm thấy"});
    }

});

//localhost: 3000/danh-muc/delete-category?id=abcd
router.delete("/delete-category", async function(req, res){
    const {id} = req.query;
    const item = await categoryRouter.findById(id);
    if(item){
        await categoryRouter.findByIdAndDelete(id);
        res.status(200).json({status: true, message: "xóa thành công"});

    }else{
        res.status(200).json({status: false, message:"không tìm thấy"});
    }
});
//lay toan bo danh sach san pham co trong db
router.get("/all", async function (req, res) {
    const list = await productRouter.find({ $and: [{ price: { $gt: 15000 } }, { quantity: { $gt: 10 } }] });
    response.status(200).json({status: true, message: "thanh cong", data: list});   
})
module.exports = router;

