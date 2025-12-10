var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const swaggerUi = require('swagger-ui-express');
const fs = require("fs");
const YAML = require('yaml');

// 1. Khai báo Swagger
// Đọc và parse file YAML cho tài liệu API
const file = fs.readFileSync('./api-docs.yaml', 'utf8');
const swaggerDocument = YAML.parse(file);

// 2. Kết nối Mongoose và đăng ký Models
// Yêu cầu (require) các models để Mongoose biết về schema
const mongoose = require("mongoose");
require("./models/category");
require("./models/product");
require("./models/img");
require("./models/Order");
require("./models/user");
require("./models/Review");
require("./models/OrderDetail");
require("./models/cart");

// 3. Khai báo Routers
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var categoryRouter = require('./routes/categoryRouter');
var productRouter = require('./routes/productRouter');
var imageRouter = require('./routes/imgRouter');

var app = express();

// --- Middleware Setup ---

// View engine setup (Handlebars)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json()); // Dùng để parse JSON body
app.use(express.urlencoded({ extended: false })); // Dùng để parse URL-encoded body
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public'))); // Phục vụ các tệp tĩnh

// Cấu hình Swagger UI (Tài liệu API)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// --- Database Connection ---

// Lưu ý: Trong dự án thực tế, bạn nên dùng biến môi trường (process.env.MONGO_URI)
mongoose.connect('mongodb+srv://huyphatdang1806_db_user:3GF8u65VCO0gch3U@cluster0.icysydh.mongodb.net/MD20302')
    .then(() => console.log('>>>>>>>>>> DB Connected!!!!!!'))
    .catch(err => console.log('>>>>>>>>> DB Error: ', err));

// --- Router Setup ---

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/category', categoryRouter);
app.use('/image', imageRouter);
app.use('/product', productRouter);
// --- Error Handling Middleware ---

// Bắt lỗi 404 (Not Found) và chuyển tiếp đến error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler (Xử lý lỗi cuối cùng)
app.use(function(err, req, res, next) {
    // Chỉ hiển thị stack trace chi tiết ở môi trường development
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // Render trang lỗi (status có thể là 404 hoặc 500)
    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;