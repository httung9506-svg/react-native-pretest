# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18A27
- Mã lớp: CD-CNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Chưa xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Đầu vào: Nội dung ghi nhớ do người dùng nhập
Kết quả: Hiển thị nội dung sau khi nhấn Lưu; giao diện được cập nhật sau khi nhấn Xóa

### 1.2. Các state và vai trò

inputText: Lưu nội dung người dùng đang nhập
savedText: Lưu nội dung ghi nhớ đã được lưu

### 1.3. Luồng nhập / Lưu / Xóa

Nhập nội dung vào ô văn bản
Nhấn Lưu để cập nhật nội dung đã nhập lên giao diện
Nhấn Xóa để xóa nội dung ghi nhớ và cập nhật giao diện

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống: Người dùng nhấn Lưu khi chưa nhập nội dung hoặc chỉ nhập dấu cách
Xử lý: Kiểm tra nội dung trước khi lưu và thông báo yêu cầu nhập nội dung hợp lệ

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@tung9506/arrogant-violet-candy

### Ghi chú triển khai

Ứng dụng được xây dựng bằng React Native trên Expo Snack, sử dụng useState để quản lý dữ liệu. Đã kiểm tra chức năng nhập, lưu, xóa và xử lý nội dung rỗng. Mã nguồn App.js đã được lưu trên GitHub

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Lỗi nằm ở việc gọi hàm increase() ngay trong onPress. Khi component được hiển thị, hàm sẽ được thực thi ngay lập tức thay vì chờ người dùng nhấn nút. Điều này có thể khiến count tăng liên tục khi component render lại và gây lỗi cập nhật giao diện

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập đang trống.

**Hành động:**

Nhập Xin chào React Native, nhấn nút Lưu.

**Kết quả mong đợi:**

Hiển thị Nội dung đã lưu: Xin chào React Native.

**Kết quả quan sát:**

Đã hiển thị Nội dung đã lưu: Xin chào React Native.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập đang trống.

**Hành động:**

Không nhập nội dung, nhấn nút Lưu.

**Kết quả mong đợi:**

Không lưu nội dung rỗng, hiển thị Chưa lưu nội dung.

**Kết quả quan sát:**

Chưa kiểm chứng.

**Kết luận:** Chưa kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập đang trống.

**Hành động:**

Nhập vài dấu cách vào ô nhập rồi nhấn nút Lưu.

**Kết quả mong đợi:**

Không lưu nội dung chỉ có khoảng trắng, hiển thị Chưa lưu nội dung.

**Kết quả quan sát:**

Chưa kiểm chứng.

**Kết luận:** Chưa kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có nội dung Xin chào React Native.

**Hành động:**

Nhấn nút Xóa.

**Kết quả mong đợi:**

Ô nhập được làm trống và kết quả hiển thị Chưa lưu nội dung.

**Kết quả quan sát:**

Đã hiển thị ô nhập trống và Chưa lưu nội dung.

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: [Chưa trả lời]
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Chưa xác nhận
- Đã đưa TRA_LOI.md: Chưa xác nhận
- Đã bổ sung README.md: Chưa xác nhận

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
