const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const imgSchema = new Schema({
    id: { type: ObjectId }, // khóa chính
    link: { type: String },
    productID: { type: ObjectId, ref: "product" }//tham chiếu đến model "product"
});
module.exports = mongoose.models.img || mongoose.model('img', imgSchema);