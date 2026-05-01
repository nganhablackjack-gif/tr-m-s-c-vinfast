# 📊 Danh Sách Trạm Sạc Còn Thiếu - VinFast HCMC

## 📋 Tóm Tắt Hiện Tại

Ứng dụng hiện đang có:
- ✅ **30 trạm sạc** (Dữ liệu mẫu ban đầu)
- ❌ **Cần thêm** khoảng **80+ trạm** từ file CSV

## 🏘️ Danh Sách Quận Huyện Cần Thêm

Dựa trên file CSV, các quận/huyện sau cần được cập nhật:

### ✅ Thành phố Thủ Đức (91 trạm)
**Status: ĐẦY ĐỦ CÓ 90+ TRẠM - CẦN THÊM HẦU HẾT**

Các trạm chính:
1. Trạm sạc VinFast Bãi đỗ xe Nguyễn Văn Út
2. Trạm sạc VinFast Chung cư Centana
3. Trạm sạc VinFast Vincom Mega Mall Thảo Điền (3 chi nhánh)
4. Trạm sạc VinFast Vinhomes Grand Park (40+ chi nhánh khác nhau)
5. Trạm sạc VinFast Vincom Plaza Lê Văn Việt (4 chi nhánh)
6. Trạm sạc VinFast Cửa hàng xăng dầu PVOIL

**Cách thêm nhanh:**
- Copy từ file CSV (dòng 8-98)
- Điền đầy đủ thông tin: id, name, address, district="Thành phố Thủ Đức", ports, latitude, longitude

---

### ❌ Quận Tân Phú
**Status: CHƯA THÊM BẤT CỨ TRẠM NÀO**

Bắt đầu từ dòng 99 của CSV. Cần scroll tiếp để xem danh sách đầy đủ.

---

### ❌ Các Quận/Huyện Khác
Theo file CSV, các quận sau cũng có trạm sạc (chưa được thêm vào ứng dụng):
- Quận 1 (Trung tâm)
- Quận 2
- Quận 3
- Quận 4
- Quận 5 (Chợ Lớn)
- Quận 6
- Quận 7 (Phú Mỹ Hưng)
- Quận 8
- Quận 9
- Quận 10
- Quận 11
- Quận 12
- Quận Bình Tân
- Quận Bình Thạnh
- Quận Gò Vấp
- Quận Phú Nhuận
- Quận Tân Bình
- Quận Tân Phú
- Huyện Bình Chánh
- Huyện Cần Giuộc
- Huyện Cần Thạnh
- Huyện Hóc Môn
- Huyện Nhà Bè
- Huyện Củ Chi

---

## 🔧 Cách Cập Nhật Hiệu Quả Nhất

### Phương Pháp 1: Copy CSV Trực Tiếp (Nhanh nhất)

1. Mở file CSV gốc: `public/charging-stations.csv`
2. Lấy thông tin từ bảng tính và format thành TypeScript:

```typescript
// Ví dụ - Quận Tân Phú (từ dòng 99 trở đi của CSV)
{
  id: 31,
  name: "[TÊN TỪ CSV]",
  address: "[ĐỊA CHỈ TỪ CSV]",
  district: "Quận Tân Phú",
  ports: "[LOẠI CỔNG TỪ CSV]",
  latitude: 10.7612,  // Ước tính hoặc lấy từ Google Maps
  longitude: 106.6045,
  mapX: 0,
  mapY: 0,
}
```

### Phương Pháp 2: Tọa Độ từ Google Maps

Nếu không có tọa độ chính xác từ CSV:
1. Mở Google Maps
2. Tìm địa chỉ
3. Nhấp chuột phải → sao chép tọa độ

---

## 📝 Ưu Tiên Cập Nhật

### 🎯 Ưu Tiên Cao (Cập nhật trước)
1. **Thành phố Thủ Đức** - 90+ trạm (phần lớn là Vinhomes Grand Park)
2. **Quận 1** - Quận lớn, trung tâm TP
3. **Quận 7** - Phú Mỹ Hưng, nhiều trạm

### 🟡 Ưu Tiên Trung Bình
4. Quận 2, 3, 4, 5
5. Quận 8, 9, 10, 11, 12

### 🔵 Ưu Tiên Thấp (Sau cùng)
- Quận ngoại thành: Tân Bình, Bình Tân, Gò Vấp
- Các huyện: Bình Chánh, Cần Giuộc, Hóc Môn, Nhà Bè, Củ Chi

---

## 🚀 Script Giúp Tự Động Hóa

Nếu bạn muốn viết script Python để parse CSV và generate TypeScript:

```python
import csv

csv_path = "public/charging-stations.csv"
current_district = None
station_id = 31  # Bắt đầu từ ID tiếp theo

with open(csv_path, 'r', encoding='utf-8') as f:
    for row in csv.reader(f):
        # Kiểm tra nếu là dòng district header
        if row and len(row) >= 1 and any(kw in row[0] for kw in ['Quận', 'Huyện', 'Thành phố']):
            current_district = row[0]
            print(f"\n// {current_district}")
            continue
        
        # Kiểm tra nếu là dòng station data
        if row and len(row) >= 4 and row[0].isdigit():
            stt, name, address, ports = row[0], row[1], row[2], row[3]
            print(f"""{{
  id: {station_id},
  name: "{name}",
  address: "{address}",
  district: "{current_district}",
  ports: "{ports}",
  latitude: 10.7769,  // TODO: Thêm tọa độ từ Google Maps
  longitude: 106.7009,
  mapX: 0,
  mapY: 0,
}},""")
            station_id += 1
```

---

## 📌 Kiểm Tra Công Việc

Sau khi thêm dữ liệu, kiểm tra:

- [ ] Tất cả ID là duy nhất và tăng dần
- [ ] District tên chính xác (không typo)
- [ ] Tọa độ hợp lệ (latitude 10.x, longitude 106.x)
- [ ] mapX, mapY để 0 (để hệ thống tính toán)
- [ ] Không có dấu ngoặc kép lạ trong tên/địa chỉ
- [ ] Mở ứng dụng, kiểm tra bộ lọc quận/huyện có tất cả

---

## 💡 Gợi Ý

- **Vinhomes Grand Park** có 40+ trạm con tại Thủ Đức - đây là dự án lớn nhất
- Nhiều trạm xăng dầu **PVOIL** có sạc VinFast
- Tọa độ có thể dùng **tọa độ tâm quận** nếu không tìm được chính xác

---

## 📥 File CSV Gốc

File được lưu tại: `/vercel/share/v0-project/public/charging-stations.csv`

Bạn có thể:
1. Tải về máy tính
2. Mở bằng Excel, Google Sheets
3. Sắp xếp, lọc dữ liệu theo quận
4. Sao chép dần từng quận vào ứng dụng
