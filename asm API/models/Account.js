const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const accountSchema = new Schema({
    id: { type: ObjectId }, // khóa chính tự sinh
    email: { type: String, required: true, unique: true }, // email người dùng
    password: { type: String, required: true }, // mật khẩu đã mã hóa
    fullName: { type: String, required: true } // tên đầy đủ
});

module.exports = mongoose.models.account || mongoose.model('account', accountSchema);
