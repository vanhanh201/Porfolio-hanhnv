1. Khởi tạo & Đồng bộ Master Data Khách hàng

⁠Danh Mục Khách Hàng (AR20400). Đảm bảo các trường Kênh KH (GT, MT...), Nhóm KH (Dealer, Retail...), Loại Điểm Bán đã được lưu đúng chuẩn

2. Cài đặt Tuyến Bán Hàng (MCP)

⁠Cài đặt Sub-route (Tần suất viếng thăm) tại OM29000. Gắn KH vào tuyến tại Tạo Tuyến Khách Hàng (OM28500) và gắn cho NVBH tại OM28600

3. Khách hàng mới (Mở mới điểm bán)

⁠Duyệt KH Từ Tablet (AR20500)

4. Quy trình bán hàng (Sales Steps)

⁠SA01303 (Cài Đặt Các Bước Bán Hàng), tick chọn "Active" và "Required" cho các bước: Kiểm tồn kho (StockOutletFragment), Trưng bày (DisplayRemarkFragment), Đơn hàng (TakeOrderFragment)

5. Áp dụng Bảng giá & Lên đơn

Khởi tạo bảng giá tại Giá Bán (OM20700), áp dụng linh hoạt theo Kênh KH, Nhóm KH hoặc Sản phẩm

6. CTKM Tự động

7. Lựa chọn Quà tặng & Xử lý Hết Tồn Kho

8. CTKM Thủ công (Manual Promos)

9. Chương trình Tích Lũy (CTTL)

⁠Đăng ký -> Xét duyệt -> Trả thưởng hoạt động xuyên suốt.
⁠Tạo CTTL tại OM27700
⁠Yêu cầu có 2 bước duyệt
SS và ASM -> có thể từ chối và duyệt

-> Sau khi duyệt rồi -> không thay đổi được, nếu muốn đổi thì liện hệ Trade thay đổi
Trade duyệt rồi không sửa nữa(người duyệt cuối cùng về Trade)

10. Chương trình Trưng Bày (CTTB)

⁠Đăng ký -> Xét duyệt -> Trả thưởng hoạt động xuyên suốt.
⁠Duyệt đky CTTB mà sale đky cho khách hàng dưới app
Phân quyền cho ASM hoặc SS duyệt CTTB (custom) -> 1 trong 2 role có thể duyệt(khi duyệt rồi người còn lại sẽ thấy là status "Đã Duyệt")

11. Áp dụng Trả Thưởng (Rewards)

⁠Đảm bảo CTTB và CTTL đã đến hạn "Thời gian trả thưởng
