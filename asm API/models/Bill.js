const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const billSchema = new Schema({
    id: { type: ObjectId }, // khóa chính tự sinh
    billID: { type: String, required: true, unique: true }, // mã hóa đơn
    email: { type: String, required: true }, // email người đặt (FK)
    date: { type: Date, default: Date.now }, // ngày lập
    total: { type: Number, required: true } // tổng tiền
});

module.exports = mongoose.models.bill || mongoose.model('bill', billSchema);
