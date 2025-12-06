const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const productSchema = new Schema({
    id: { type: ObjectId }, // khóa chính tự sinh
    productID: { type: String, required: true, unique: true }, // mã sản phẩm
    productName: { type: String, required: true }, // tên sản phẩm
    description: { type: String }, // mô tả
    price: { type: Number, required: true }, // đơn giá
    cateID: { type: String, required: true } // mã danh mục (FK)
});

module.exports = mongoose.models.product || mongoose.model('product', productSchema);
