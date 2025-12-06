const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const billDetailSchema = new Schema({
    id: { type: ObjectId }, // khóa chính tự sinh
    billID: { type: String, required: true }, // mã hóa đơn (FK)
    productID: { type: String, required: true }, // mã sản phẩm (FK)
    quantity: { type: Number, required: true }, // số lượng
    price: { type: Number, required: true } // đơn giá tại thời điểm đặt
});

billDetailSchema.index({ billID: 1, productID: 1 }, { unique: true }); // mỗi sản phẩm chỉ xuất hiện 1 lần trong hóa đơn

module.exports = mongoose.models.billDetail || mongoose.model('billDetail', billDetailSchema);
