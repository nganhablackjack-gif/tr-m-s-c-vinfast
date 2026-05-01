'use client';

import { useState, useMemo } from 'react';
import SearchFilters from '@/components/search-filters';
import ChargingStationsMap from '@/components/charging-map';
import { STATIONS_WITH_COORDS, STATIONS_BY_DISTRICT } from '@/lib/charging-stations-data';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  // Tính toán dữ liệu biểu đồ so sánh (Cái này hiện hay không tùy bạn, tôi cứ để đây)
  const districtStats = useMemo(() => {
    return Object.entries(STATIONS_BY_DISTRICT)
      .map(([name, stations]) => ({
        name,
        count: stations.length,
      }))
      .sort((a, b) => b.count - a.count);
  }, []);

  const maxCount = districtStats[0]?.count || 0;

  // Tính số lượng trạm dựa trên tìm kiếm và quận đã chọn
  const filteredCount = useMemo(() => {
    return STATIONS_WITH_COORDS.filter((station) => {
      const matchesSearch =
        station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        station.address.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDistrict = !selectedDistrict || station.district === selectedDistrict;

      return matchesSearch && matchesDistrict;
    }).length;
  }, [searchQuery, selectedDistrict]);

  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 border-b border-gray-200 pb-6 text-center">
          <h1 className="text-4xl font-bold text-[#2d5f3f] mb-2">
            Hệ thống Trạm sạc VinFast tại TP.HCM (trước sáp nhập)
          </h1>
          <p className="text-gray-600 text-lg">
            Vui lòng chọn quận/huyện để bắt đầu tra cứu dữ liệu
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-gradient-to-r from-[#2d5f3f]/5 to-[#f59e0b]/5 rounded-lg p-6 mb-8">
          <SearchFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedDistrict={selectedDistrict}
            onDistrictChange={setSelectedDistrict}
            resultCount={filteredCount}
          />
        </div>

        {/* CHỖ THAY ĐỔI CHÍNH: Chỉ hiện kết quả khi đã chọn quận */}
        {selectedDistrict ? (
          <>
            {/* Results Info */}
            <div className="mb-6 flex items-center justify-between animate-in fade-in duration-500">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#2d5f3f]">{filteredCount}</span>
                <span className="text-gray-600">trạm sạc tại {selectedDistrict}</span>
              </div>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDistrict('');
                }}
                className="text-[#2d5f3f] hover:text-[#f59e0b] font-medium text-sm transition-colors"
              >
                ← Xóa bộ lọc
              </button>
            </div>

            {/* Bản đồ/Danh sách trạm */}
            <div className="animate-in slide-in-from-bottom-4 duration-700">
              <ChargingStationsMap
                searchQuery={searchQuery}
                selectedDistrict={selectedDistrict}
              />
            </div>
          </>
        ) : (
          /* Nếu chưa chọn quận, hiện một thông báo gợi ý hoặc hình ảnh minh họa */
          <div className="py-20 text-center border-2 border-dashed border-gray-200 rounded-2xl">
            <span className="text-5xl mb-4 block">📍</span>
            <h3 className="text-xl font-medium text-gray-400">
              Chọn một quận hoặc huyện phía trên để xem bản đồ trạm sạc
            </h3>
          </div>
        )}

        {/* Biểu đồ so sánh quy mô - Luôn hiện để người dùng có cái nhìn tổng quan */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8 border border-gray-100">
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-2xl font-bold text-[#2d5f3f]">Toàn cảnh hạ tầng trạm sạc</h2>
            <p className="text-gray-500">Thống kê quy mô phân bổ trên toàn thành phố</p>
          </div>
          
          {/* Chú thích nguồn tham khảo */}
<div className="mt-8 mb-12 p-4 bg-gray-50 rounded-lg border-l-4 border-[#2d5f3f] flex items-start gap-3 animate-in fade-in duration-1000">
  <span className="text-xl">ℹ️</span>
  <div className="text-sm text-gray-600">
    <p className="font-semibold text-[#2d5f3f] mb-1">Ghi chú về dữ liệu:</p>
    <p>
      Dữ liệu về danh sách các trạm sạc VinFast tại khu vực TP. Hồ Chí Minh được tổng hợp và đối soát dựa trên thông tin từ:{" "}
      <a 
        href="https://oto360.net/tram-sac-vinfast-ho-chi-minh#heading-1" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-[#f59e0b] hover:underline font-medium"
      >
        Oto360.net
      </a>
      . Các tọa độ hiển thị trên bản đồ mang tính chất tương đối giúp xác định khu vực phân bổ.
    </p>
  </div>
</div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-4">
            {districtStats.map((item) => (
              <div 
                key={item.name} 
                className={`flex flex-col mb-2 p-2 rounded-lg transition-colors cursor-pointer ${selectedDistrict === item.name ? 'bg-white shadow-sm ring-1 ring-[#2d5f3f]' : ''}`}
                onClick={() => setSelectedDistrict(item.name)} // Click vào biểu đồ chọn quận luôn cho tiện
              >
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">{item.name}</span>
                  <span className="font-bold text-[#2d5f3f]">{item.count} trạm</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-[#f59e0b] h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${(item.count / maxCount) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* ... các cột footer giữ nguyên ... */}
        </div>
      </div>
    </main>
  );
}