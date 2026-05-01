# Hướng Dẫn Thêm Trạm Sạc và Quận Huyện - VinFast Charging Stations Map

## Cấu Trúc Dữ Liệu Hiện Tại

Tất cả dữ liệu trạm sạc được lưu trong file: **`lib/charging-stations-data.ts`**

### Interface ChargingStation

```typescript
interface ChargingStation {
  id: number;                 // ID duy nhất (số thứ tự)
  name: string;              // Tên trạm sạc
  address: string;           // Địa chỉ đầy đủ
  district: string;          // Tên quận/huyện (ví dụ: "Quận 1", "Thành phố Thủ Đức")
  ports: string;             // Mô tả các cổng sạc (ví dụ: "02 cổng sạc 11Kw, 02 cổng sạc 60Kw")
  latitude: number;          // Vĩ độ (Latitude)
  longitude: number;         // Kinh độ (Longitude)
  mapX: number;              // Tính toán tự động - % từ trái sang phải
  mapY: number;              // Tính toán tự động - % từ trên xuống dưới
}
```

---

## Cách Thêm Trạm Sạc Mới

### Bước 1: Lấy Tọa Độ Địa Lý

1. Mở Google Maps: https://maps.google.com
2. Tìm địa chỉ trạm sạc
3. Nhấp chuột phải vào vị trí → Nhấp vào tọa độ ở dưới cùng
4. Sao chép tọa độ (định dạng: `10.7769, 106.7009`)

### Bước 2: Thêm Vào Array `CHARGING_STATIONS`

Mở file `lib/charging-stations-data.ts` và thêm station mới vào mảng `CHARGING_STATIONS`:

```typescript
{
  id: 31,  // Tăng ID từ station trước đó
  name: "Trạm sạc VinFast [Tên Trạm]",
  address: "[Địa chỉ đầy đủ]",
  district: "[Quận/Huyện]",
  ports: "[Mô tả cổng sạc]",
  latitude: 10.7421,    // Lấy từ Google Maps (số đầu)
  longitude: 106.7521,  // Lấy từ Google Maps (số sau)
  mapX: 0,  // Để 0 - sẽ tính toán tự động
  mapY: 0,  // Để 0 - sẽ tính toán tự động
}
```

### Ví Dụ Cụ Thể

Giả sử bạn muốn thêm trạm tại Quận 11:

```typescript
{
  id: 31,
  name: "Trạm sạc VinFast Bãi đỗ xe Phương Sài",
  address: "Số 250, Đường 3/2, Phường 11, Quận 10",
  district: "Quận 10",
  ports: "04 cổng sạc 60Kw, 02 cổng sạc 30Kw",
  latitude: 10.7521,
  longitude: 106.6721,
  mapX: 0,
  mapY: 0,
}
```

---

## Danh Sách Quận Huyện TPHCM (Tham Khảo)

Khi thêm station, sử dụng tên chính xác sau cho `district`:

### Thành Phố Thủ Đức (Được gộp từ 3 quận: 2, 9, Thủ Đức cũ)
- `"Thành phố Thủ Đức"`

### Các Quận Nội Thành (24 quận)
1. `"Quận 1"` - Trung tâm TP (Bến Nghé, Ben Nghe...)
2. `"Quận 2"` - Thạnh Mỹ Lợi, Cát Lái
3. `"Quận 3"` - Võ Oanh, Bến Thành
4. `"Quận 4"` - Quận 4 (Phường 1-16)
5. `"Quận 5"` - Chợ Lớn, Nguyễn Hữu Cảnh
6. `"Quận 6"` - Phường 1-14
7. `"Quận 7"` - Phú Mỹ Hưng, Tân Thuận
8. `"Quận 8"` - Bình Hưng Hòa, Bình Thạnh
9. `"Quận 9"` - Long Bình, Thạnh Lộc
10. `"Quận 10"` - Thạch Thị Thanh, Phường 1-16
11. `"Quận 11"` - Chương Dương, Phường 1-16
12. `"Quận 12"` - Tân Chánh Hiệp, Phường 1-16
13. `"Quận Bình Tân"` - Tân Tạo, Bình Trị Đông
14. `"Quận Bình Thạnh"` - Quang Trung, Phường 1-16
15. `"Quận Gò Vấp"` - Quang Trung, Phường 1-16
16. `"Quận Phú Nhuận"` - Phú Nhuận, Phường 1-16
17. `"Quận Tân Bình"` - Tân Bình, Phường 1-16
18. `"Quận Tân Phú"` - Hòa Thạnh, Phường 1-16
19. `"Huyện Bình Chánh"` - Vĩnh Lộc, Long An
20. `"Huyện Cần Giuộc"` - Khu công nghiệp, Trung Quốc
21. `"Huyện Cần Thạnh"` - Huyện ngoại thành
22. `"Huyện Hóc Môn"` - Hóc Môn, Lô Gôn
23. `"Huyện Nhà Bè"` - Nhà Bè, Long Thới
24. `"Huyện Củ Chi"` - Tây Thạnh, Phú Mỹ

---

## Tọa Độ Công Cộng - Lấy Nhanh Tâm Quận (Reference Points)

Nếu không có tọa độ chính xác, có thể dùng tọa độ tâm quận (tuỳ từng quận):

```typescript
const DISTRICT_CENTERS = {
  "Quận 1": { lat: 10.7769, lng: 106.6968 },
  "Quận 2": { lat: 10.7521, lng: 106.7421 },
  "Quận 3": { lat: 10.7881, lng: 106.6917 },
  "Quận 4": { lat: 10.7541, lng: 106.6798 },
  "Quận 5": { lat: 10.7621, lng: 106.6598 },
  "Quận 6": { lat: 10.7521, lng: 106.6421 },
  "Quận 7": { lat: 10.7324, lng: 106.6421 },
  "Quận 8": { lat: 10.7521, lng: 106.6098 },
  "Quận 9": { lat: 10.7421, lng: 106.7521 },
  "Quận 10": { lat: 10.7798, lng: 106.6721 },
  "Quận 11": { lat: 10.8012, lng: 106.6312 },
  "Quận 12": { lat: 10.8456, lng: 106.6434 },
  "Quận Bình Tân": { lat: 10.8234, lng: 106.5834 },
  "Quận Bình Thạnh": { lat: 10.8123, lng: 106.7234 },
  "Quận Gò Vấp": { lat: 10.8523, lng: 106.6856 },
  "Quận Phú Nhuận": { lat: 10.7934, lng: 106.7112 },
  "Quận Tân Bình": { lat: 10.7823, lng: 106.6234 },
  "Quận Tân Phú": { lat: 10.7612, lng: 106.6045 },
  "Huyện Bình Chánh": { lat: 10.6512, lng: 106.4945 },
  "Huyện Cần Giuộc": { lat: 10.4234, lng: 106.6745 },
  "Huyện Cần Thạnh": { lat: 10.2156, lng: 106.5234 },
  "Huyện Hóc Môn": { lat: 10.6723, lng: 106.6512 },
  "Huyện Nhà Bè": { lat: 10.5234, lng: 106.7234 },
  "Huyện Củ Chi": { lat: 10.9234, lng: 106.4523 },
  "Thành phố Thủ Đức": { lat: 10.8234, lng: 106.7656 },
};
```

---

## Quy Tắc Đặt Tên (Best Practices)

### Tên Trạm (name)
```
✓ "Trạm sạc VinFast Bãi đỗ xe [Tên địa điểm]"
✓ "Trạm sạc VinFast Chung cư [Tên chung cư]"
✓ "Trạm sạc VinFast [Tên trung tâm thương mại]"
✗ "Sạc xe"
✗ "Trạm sạc" (quá chung chung)
```

### Địa Chỉ (address)
```
✓ "Số 250, Đường Nguyễn Huệ, Phường 1, Quận 1, Thành phố Hồ Chí Minh"
✓ "Vinhomes Central Park, Phường 22, Quận Bình Thạnh"
✗ "Quận 1" (quá ngắn)
✗ "Tầng B2 của TTTM XYZ" (thiếu đường, phường)
```

### Cổng Sạc (ports)
```
✓ "02 cổng sạc 11Kw, 02 cổng sạc 60Kw"
✓ "04 cổng sạc 80Kw, 02 cổng sạc 120Kw"
✓ "Đang cập nhật" (khi chưa rõ)
✗ "2 cổng"
✗ "Có cổng sạc" (quá mơ hồ)
```

---

## Kiểm Tra Lỗi Khi Thêm Station

Sau khi thêm, kiểm tra các điểm sau:

### 1. ID Duy Nhất
```
❌ LỖI: Hai station có ID giống nhau
✅ FIX: Mỗi station phải có ID khác nhau, tăng dần
```

### 2. District Phải Tồn Tại
```
❌ LỖI: district: "Quận 25" (không tồn tại)
✅ FIX: Dùng tên quận trong danh sách ở trên
```

### 3. Tọa Độ Hợp Lệ
```
❌ LỖI: latitude: 150.123 (vĩ độ HCMC phải 10.x)
✅ FIX: latitude: 10.7769, longitude: 106.7009
```

### 4. mapX, mapY Phải Để 0
```
❌ LỖI: Thêm mapX, mapY bằng tay
✅ FIX: Để 0 - hệ thống sẽ tính toán tự động
```

---

## Cách Cập Nhật Nhanh - Copy Paste Format

Hãy sao chép template này và điền thông tin:

```typescript
{
  id: [ID_TIẾP_THEO],
  name: "Trạm sạc VinFast [TÊN_TRẠM]",
  address: "[ĐỊA_CHỈ_ĐẦY_ĐỦ]",
  district: "[QUẬN_HUYỆN]",
  ports: "[MÔ_TẢ_CỔNG_SẠC]",
  latitude: [VĨ_ĐỘ],
  longitude: [KINH_ĐỘ],
  mapX: 0,
  mapY: 0,
}
```

---

## Cột Dữ Liệu Từ CSV Gốc

Nếu bạn có dữ liệu từ file CSV, các cột tương ứng:

| CSV Column | Thuộc Tính | Ví Dụ |
|-----------|-----------|-------|
| STT | id | 1, 2, 3... |
| Tên trạm sạc | name | Trạm sạc VinFast... |
| Địa chỉ | address | Số 250, Đường... |
| Quận/Huyện | district | Quận 1 |
| Loại cổng sạc | ports | 02 cổng 11Kw... |
| Latitude | latitude | 10.7769 |
| Longitude | longitude | 106.7009 |

---

## Lưu Ý Quan Trọng

1. **Sau khi thêm dữ liệu**, file sẽ tự động tính toán `mapX` và `mapY` qua hàm:
   ```typescript
   const latToY = (lat: number): number => {...};
   const lngToX = (lng: number): number => {...};
   ```

2. **Ứng dụng sẽ tự động cập nhật** `STATIONS_BY_DISTRICT` và `DISTRICTS` khi dữ liệu thay đổi

3. **Kiểm tra tọa độ** bằng cách mở https://maps.google.com và kéo thả marker để xác nhận

4. **Format số thập phân**: Luôn dùng `.` không dùng `,` (ví dụ: `10.7769` không phải `10,7769`)

5. **Quản lý ID**: Luôn tăng ID dần, không bao giờ xóa trước khi thay thế

---

## Tiếp Theo

Khi thêm xong dữ liệu:
1. Lưu file `lib/charging-stations-data.ts`
2. Ứng dụng sẽ tự động cập nhật giao diện
3. Thử tìm kiếm trạm mới trong app
4. Kiểm tra hiển thị tên quận/huyện trong bộ lọc
