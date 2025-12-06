const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const categorySchema = new Schema({
    id: { type: ObjectId }, // khóa chính tự sinh
    cateID: { type: String, required: true, unique: true }, // mã danh mục
    cateName: { type: String, required: true }, // tên danh mục
    parentID: { type: ObjectId, ref: 'category' } // nếu có danh mục cha
});

module.exports = mongoose.models.category || mongoose.model('category', categorySchema);
