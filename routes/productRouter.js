var express = require("express");
var router = express.Router();
var productModel = require("../models/product"); // Import Product Model
var upload = require("../utils/upload"); // Import middleware upload (multer)
var sendMail = require("../utils/Mail"); // Import module gửi mail

// =================================================================
// ============== CÁC API CƠ BẢN (CRUD) ============================
// =================================================================

// Lấy toàn bộ danh sách sản phẩm
// GET: /product/
router.get("/get-all", async function (req, res) {
    try {
        const list = await productModel.find();
        res.status(200).json({ status: true, message: "Danh sách sản phẩm", data: list });
    } catch (e) {
        console.error("Lỗi khi lấy danh sách sản phẩm:", e);
        res.status(500).json({ status: false, message: "Lỗi Server" });
    }
});

// Lấy toàn bộ danh sách sản phẩm có trong DB (Endpoint thay thế)
// GET: /product/all
router.get("/all", async function (req, res) {
    try {
        const list = await productModel.find();
        res.status(200).json({ status: true, message: "Thành công", data: list });
    } catch (e) {
        console.error("Lỗi khi lấy danh sách sản phẩm:", e);
        res.status(500).json({ status: false, message: "Lỗi Server" });
    }
});


// Thêm sản phẩm
// POST: /product/add-product
router.post("/add-product", async function (req, res) {
    try {
        // ✅ THÊM 'id' vào destructuring từ req.body
        const { id, name, description, price, quantity, status, CateID } = req.body; 

        // Validation cơ bản (Tùy chọn) - Vẫn giữ nguyên
        if (!name || price == null || quantity == null || !CateID) {
            return res.status(400).json({ status: false, message: "Thiếu các trường bắt buộc (name, price, quantity, CateID)" });
        }

        const newProduct = {
            // ✅ SỬ DỤNG ID DO NGƯỜI DÙNG CUNG CẤP (sẽ ánh xạ tới _id của MongoDB)
            _id: id, 
            name,
            description,
            price,
            quantity,
            status,
            createAt: new Date(),
            updateAt: new Date(),
            CateID
        };

        // Nếu 'id' được cung cấp, nó sẽ được sử dụng; nếu không, Mongoose sẽ tự động tạo _id.
        await productModel.create(newProduct); 

        res.status(201).json({
            status: true,
            message: "Thêm sản phẩm thành công"
        });

    } catch (e) {
        console.log(e);
        // Lưu ý: Nếu người dùng cố gắng thêm sản phẩm với một ID đã tồn tại, lỗi sẽ là "E11000 duplicate key error"
        res.status(400).json({ status: false, message: "Thêm sản phẩm thất bại" });
    }
});
// Cập nhật sản phẩm
// PUT: /product/update-product
router.put("/update-product", async function (req, res) {
    try {
        const { id, name, description, price, quantity, status, CateID } = req.body;

        if (!id) {
            return res.status(400).json({ status: false, message: "Thiếu ID sản phẩm cần cập nhật" });
        }

        const item = await productModel.findById(id); 

        if (!item) {
            return res.status(404).json({ status: false, message: "Không tìm thấy sản phẩm" });
        }

        // Cập nhật các trường nếu chúng được truyền vào trong body
        item.name = name ?? item.name;
        item.description = description ?? item.description;
        item.price = price ?? item.price;
        item.quantity = quantity ?? item.quantity;
        item.status = status ?? item.status; 
        item.CateID = CateID ?? item.CateID;
        item.updateAt = new Date();

        await item.save();

        res.status(200).json({ status: true, message: "Cập nhật thành công" });

    } catch (e) {
        console.log(e);
        res.status(400).json({ status: false, message: "Cập nhật thất bại" });
    }
});

// Xóa sản phẩm theo query ?id=...
// DELETE: /product/delete-product?id=123
router.delete("/delete-product", async function (req, res) {
    try {
        const { id } = req.query;

        if (!id) {
            return res.status(400).json({ status: false, message: "Thiếu ID sản phẩm cần xóa" });
        }

        const result = await productModel.findByIdAndDelete(id);

        if (!result) {
            return res.status(404).json({ status: false, message: "Không tìm thấy sản phẩm để xóa" });
        }

        res.status(200).json({ status: true, message: "Xóa thành công" });

    } catch (e) {
        console.log(e);
        res.status(400).json({ status: false, message: "Xóa thất bại" });
    }
});

// Xóa sản phẩm theo params /delete-product-2/:id
// DELETE: /product/delete-product-2/123
router.delete("/delete-product-2/:id", async function (req, res) {
    try {
        const { id } = req.params;

        const result = await productModel.findByIdAndDelete(id); 

        if (!result) {
            return res.status(404).json({ status: false, message: "Không tìm thấy sản phẩm để xóa" });
        }
        
        res.status(200).json({ status: true, message: "Xóa thành công" });

    } catch (e) {
        console.log(e);
        res.status(400).json({ status: false, message: "Xóa thất bại" });
    }
});


// =================================================================
// ============== CÁC API TRUY VẤN NÂNG CAO ========================
// =================================================================

// Lưu ý: Đã sửa productRouter -> productModel trong tất cả các truy vấn dưới đây

// 1. Lọc danh sách sản phẩm có giá lớn hơn 50,000
// GET: /product/price-gt-50000
router.get("/price-gt-50000", async function (req, res) {
    const list = await productModel.find({ price: { $gt: 50000 } });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 2. Lọc danh sách sản phẩm có số lượng nhỏ hơn 10
// GET: /product/quantity-lt-10
router.get("/quantity-lt-10", async function (req, res) {
    const list = await productModel.find({ quantity: { $lt: 10 } });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 3. Tìm sản phẩm có name chứa từ khóa “áo thun2”
// GET: /product/name-aothun2
router.get("/name-aothun2", async function (req, res) {
    const list = await productModel.find({ name: { $regex: "Áo thun 2", $options: "i" } });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 4. Sắp xếp sản phẩm theo giá tăng dần
// GET: /product/sort-price-asc
router.get("/sort-price-asc", async function (req, res) {
    const list = await productModel.find().sort({ price: 1 });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 5. Lấy 3 sản phẩm có giá cao nhất
// GET: /product/top3-price
router.get("/top3-price", async function (req, res) {
    const list = await productModel.find().sort({ price: -1 }).limit(3);
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 6. Lấy 5 sản phẩm có số lượng nhiều nhất
// GET: /product/top5-quantity
router.get("/top5-quantity", async function (req, res) {
    const list = await productModel.find().sort({ quantity: -1 }).limit(5);
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 7. Lấy danh sách sản phẩm được tạo trong ngày hôm nay (dựa vào createAt)
// GET: /product/created-today
router.get("/created-today", async function (req, res) {
    const start = new Date();
    start.setHours(0,0,0,0);
    const end = new Date();
    end.setHours(23,59,59,999);
    const list = await productModel.find({ createAt: { $gte: start, $lte: end } });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 8. Lọc sản phẩm có giá nằm trong khoảng từ 20,000 đến 100,000
// GET: /product/price-range
router.get("/price-range", async function (req, res) {
    const list = await productModel.find({ price: { $gte: 20000, $lte: 100000 } });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 9. Lấy danh sách sản phẩm có tên bắt đầu bằng chữ “Quần jean 1”
// GET: /product/name-start-quanjean1
router.get("/name-start-quanjean1", async function (req, res) {
    const list = await productModel.find({ name: { $regex: "Quần jean 1", $options: "i" } });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});


// 10. Tìm sản phẩm theo nhiều điều kiện: giá < 100,000 và quantity > 20
// GET: /product/multi-condition
router.get("/multi-condition", async function (req, res) {
    const list = await productModel.find({ $and: [{ price: { $lt: 100000 } }, { quantity: { $gt: 20 } }] });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 11. Lấy danh sách sản phẩm có giá < 100,000 và status = true, đồng thời sắp xếp theo giá giảm dần
// GET: /product/status-true-price-lt-100000
router.get("/status-true-price-lt-100000", async function (req, res) {
    const list = await productModel.find({ $and: [{ price: { $lt: 100000 } }, { status: true }] }).sort({ price: -1 });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 12. Lấy sản phẩm có quantity nằm trong khoảng từ 10 đến 30 và name chứa từ “Quần jean 1”
// GET: /product/quantity-range-name-quanjean1
router.get("/quantity-range-name-quanjean1", async function (req, res) {
    const list = await productModel.find({ $and: [{ quantity: { $gte: 10, $lte: 30 } },{ name: { $regex: "Quần jean 1", $options: "i" } }] });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 13. Tìm sản phẩm theo nhiều điều kiện: name chứa “kem” hoặc “socola”, và giá > 200,000
// GET: /product/name-kem-or-socola-price-gt-200000
router.get("/name-kem-or-socola-price-gt-200000", async function (req, res) {
    const list = await productModel.find({ 
        $and: [
            { $or: [{ name: { $regex: "kem", $options: "i" } }, { name: { $regex: "socola", $options: "i" } }] },
            { price: { $gt: 200000 } }
        ]
    });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 14. Lấy danh sách sản phẩm có quantity > 20, sắp xếp theo quantity giảm dần, sau đó theo price tăng dần
// GET: /product/quantity-gt-20-sort
router.get("/quantity-gt-20-sort", async function (req, res) {
    const list = await productModel.find({ quantity: { $gt: 20 } }).sort({ quantity: -1, price: 1 });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 15. Lấy danh sách sản phẩm theo cateID nhưng loại bỏ các sản phẩm có status = false
// GET: /product/cateid-status-true?cateID=...
router.get("/cateid-status-true", async function (req, res) {
    const { cateID } = req.query;
    const list = await productModel.find({ CateID: cateID, status: { $ne: false } }); // Sửa cateID -> CateID để khớp với Schema
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 16. Tìm sản phẩm có price thấp nhất trong toàn bộ danh sách
// GET: /product/min-price
router.get("/min-price", async function (req, res) {
    const list = await productModel.find().sort({ price: 1 }).limit(1);
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 17. Tìm 5 sản phẩm có price cao nhất nhưng quantity phải lớn hơn 10
// GET: /product/top5-price-quantity-gt-10
router.get("/top5-price-quantity-gt-10", async function (req, res) {
    const list = await productModel.find({ quantity: { $gt: 10 } }).sort({ price: -1 }).limit(5);
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 18. Tìm tất cả sản phẩm có name bắt đầu bằng chữ “Bánh” và description chứa từ “vani”
// GET: /product/name-banh-description-vani
router.get("/name-banh-description-vani", async function (req, res) {
    const list = await productModel.find({$and: [{ name: { $regex: "^Bánh", $options: "i" } },
        { description: { $regex: "vani", $options: "i" } }
    ]
    });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 19. Lọc danh sách sản phẩm tạo trong vòng 7 ngày trở lại đây dựa vào createAt
// GET: /product/created-last7days
router.get("/created-last7days", async function (req, res) {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 7);
    const list = await productModel.find({ createAt: { $gte: start, $lte: end } });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 20. Lấy danh sách sản phẩm theo cateID, và chỉ trả về các field: name, price, quantity
// GET: /product/cateid-select-fields?cateID=...
router.get("/cateid-select-fields", async function (req, res) {
    const { cateID } = req.query;
    const list = await productModel.find({ CateID: cateID }).select("name price quantity"); // Sửa cateID -> CateID
    res.status(200).json({status: true, message: "thanh cong", data: list});
});

// 21. Tìm sản phẩm có price từ 20,000 đến 200,000 và name KHÔNG chứa chữ “socola”
// GET: /product/price-range-name-not-socola
router.get("/price-range-name-not-socola", async function (req, res) {
    const list = await productModel.find({ price: { $gte: 20000, $lte: 200000 },
        name: { $not: { $regex: "socola", $options: "i" } }
    });
    res.status(200).json({status: true, message: "thanh cong", data: list});
});


// Upload file hình ảnh
// POST: /product/upload
router.post('/upload', [upload.single('hinhAnh')],
    async (req, res, next) => {
        try {
            const { file } = req;
            if (!file) {
               return res.json({ status: 0, link : "" }); 
            } else {
                // Tùy chỉnh URL nếu cần thiết (dựa trên cấu hình Express static folder)
                const url = `http://localhost:3000/images/${file.filename}`;
                return res.json({ status: 1, url : url });
            }
        } catch (error) {
            console.log('Upload image error: ', error);
            return res.json({status: 0, link : "" });
        }
    });

// Gửi mail
// POST: /product/send-mail
router.post("/send-mail", async function(req, res, next){
    try{
        const {to, subject, content} = req.body;
        
        // 2. Tạo nội dung HTML (Template email)
        const htmlContent = `
        <div style="font-family: Arial, sans-serif; background-color: #e82727ff; padding: 40px 0; margin: 0;">
          <div style="max-width: 600px; margin: 0 auto; background-color: #1a0202ff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">
            
            <div style="background-color: #aa2727ff; padding: 20px; text-align: center;">
                 <h1 style="color: #e5d6d6ff; margin: 0; font-size: 24px;">THÔNG BÁO </h1>
            </div>

            <div style="padding: 30px; color: #f2e9e9;">
              <h2 style="margin-top: 0;">Xin chào,</h2>
              
              <p style="font-size: 16px; line-height: 1.6; color: #ffffff;">
                Đây là email của phat ne.
              </p>
              
              <div style="background-color: #2b2b2b; padding: 15px; border-left: 4px solid #aa2727ff; margin: 20px 0;">
                 <p style="margin: 0; font-style: italic; color: #ffffff;">
                    "${content || 'Chúc mừng! Giao diện email HTML hiển thị thành công.'}"
                 </p>
              </div>

              <p style="font-size: 16px; line-height: 1.6; color: #ffffff;">
                Vui lòng chọn một trong các tùy chọn bên dưới để tiếp tục:
              </p>

              <div style="text-align: center; margin-top: 30px;">
                <a href="https://yourhomepage.com" style="display: inline-block; background-color: #007bff; color: #ffffff; text-decoration: none; padding: 12px 25px; border-radius: 5px; font-weight: bold; margin: 5px;">
                  Trang Chủ
                </a>
                <a href="https://yourproducts.com" style="display: inline-block; background-color: #ffc107; color: #ffffff; text-decoration: none; padding: 12px 25px; border-radius: 5px; font-weight: bold; margin: 5px;">
                  Sản Phẩm
                </a>
                <a href="https://google.com" style="display: inline-block; background-color: #5eb071ff; color: #ffffff; text-decoration: none; padding: 12px 25px; border-radius: 5px; font-weight: bold; margin: 5px;">
                  Xem Chi Tiết
                </a>
              </div>
            </div>

            <div style="background-color: #aa2727ff; padding: 15px; text-align: center; color: #f2e9e9; font-size: 12px;">
              <p style="margin: 0;"> Huy phat </p>
            </div>
          </div>
        </div>
        `;

        const mailOptions = {
            from: "Admin Sys <halon@gmail.com>",
            to: to,
            subject: subject,
            html: htmlContent
        };
        // 4. Thực hiện gửi
        await sendMail.transporter.sendMail(mailOptions);
        
        // 5. Trả về kết quả
        res.json({ status: 1, message: "Gửi mail thành công" });

    } catch(err) {
        console.log("Lỗi gửi mail:", err);
        res.json({ status: 0, message: "Gửi mail thất bại" });
    }
});


module.exports = router;