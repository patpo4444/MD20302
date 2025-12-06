// Import thư viện cần thiết
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');

// Import các route
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var accountRouter = require('./routes/account');
var categoryRouter = require('./routes/category');
var productRouter = require('./routes/product');
var billRouter = require('./routes/bill');
var billDetailRouter = require('./routes/billDetail');

var app = express();

// ✅ Kết nối MongoDB
mongoose.connect('mongodb://localhost:27017/asmandroidapi')
  .then(() => console.log('>>>>>>>>>> DB Connected!!!!!!'))
  .catch(err => console.log('>>>>>>>>> DB Error: ', err));

// ✅ Cấu hình view engine (nếu dùng hbs cho view)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

// ✅ Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ✅ Gắn route
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/account', accountRouter);
app.use('/category', categoryRouter);
app.use('/product', productRouter);
app.use('/bill', billRouter);
app.use('/bill-detail', billDetailRouter);

// ✅ Bắt lỗi 404
app.use(function(req, res, next) {
  next(createError(404));
});

// ✅ Error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
