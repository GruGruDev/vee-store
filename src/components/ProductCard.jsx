// D:\workspace\project\vee-shop\src\components\ProductCard.jsx

import { ChevronLeft, ChevronRight, Heart } from "lucide-react"; // Import thêm icons điều hướng
import { useState } from "react";

const ProductCard = ({ product }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  // THAY ĐỔI: State theo dõi index của ảnh hiện tại
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Lấy danh sách ảnh, đảm bảo là mảng (và là mảng không rỗng)
  const images =
    Array.isArray(product.imageUrls) && product.imageUrls.length > 0
      ? product.imageUrls
      : product.imageUrl
      ? [product.imageUrl]
      : []; // Fallback về mảng 1 phần tử nếu dùng cấu trúc cũ

  const totalImages = images.length;
  const isGallery = totalImages > 1;

  // Logic chuyển ảnh
  const nextImage = (e) => {
    e.stopPropagation(); // Ngăn chặn sự kiện từ nút ảnh hưởng đến thẻ cha (nếu có)
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % totalImages);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex(
      (prevIndex) => (prevIndex - 1 + totalImages) % totalImages
    );
  };

  const mainImageUrl =
    images[currentImageIndex] ||
    "https://via.placeholder.com/400?text=No+Image";

  return (
    // Nền: Vẫn giữ màu sáng (white/vee-50), bóng đổ tinh tế hơn
    <div className="bg-vee-50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-vee-300 relative group">
      {/* Only 1 Badge */}
      {product.status === "available" && (
        <div className="absolute top-3 left-3 bg-bronze-200 text-bronze-800 px-3 py-1 rounded-full text-xs font-medium z-10 shadow-sm">
          Only 1
        </div>
      )}

      {/* Sold Badge */}
      {product.status === "sold" && (
        <div className="absolute top-3 left-3 bg-vee-400 text-vee-900 px-3 py-1 rounded-full text-xs font-medium z-10 shadow-sm">
          Đã bán
        </div>
      )}

      {/* Heart Icon */}
      <button
        onClick={() => setIsFavorite(!isFavorite)}
        className="absolute top-3 right-3 bg-vee-50/90 backdrop-blur-sm p-2 rounded-full z-10 hover:scale-110 transition-transform shadow-md border border-vee-300"
        aria-label="Yêu thích"
      >
        <Heart
          size={18}
          className={
            isFavorite
              ? "fill-bronze-400 text-bronze-400"
              : "text-vee-700 hover:text-bronze-400"
          }
        />
      </button>

      {/* Image (Gallery Container) */}
      <div className="relative overflow-hidden bg-gradient-to-br from-vee-50 to-vee-100 aspect-square">
        <img
          // THAY ĐỔI: Dùng ảnh tại index hiện tại
          src={mainImageUrl}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            product.status === "sold" ? "opacity-60 grayscale" : ""
          }`}
        />

        {/* GALLERY NAVIGATION (Chỉ hiện khi có nhiều hơn 1 ảnh) */}
        {isGallery && (
          <>
            {/* Previous Button */}
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20"
              aria-label="Ảnh trước"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Next Button */}
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20"
              aria-label="Ảnh sau"
            >
              <ChevronRight size={20} />
            </button>

            {/* Index Indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-white bg-black/50 text-xs px-2 py-1 rounded-full z-20 font-medium">
              {currentImageIndex + 1} / {totalImages}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-heading font-semibold text-vee-800 mb-2 line-clamp-2">
          {product.name}
        </h3>

        <div className="text-sm text-vee-600 mb-3 space-y-1 font-body">
          <p>
            Mã: {product.code} • Size: {product.size} • Màu: {product.color}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold font-heading text-bronze-500">
            {product.price?.toLocaleString("vi-VN")}₫
          </span>

          {product.status === "available" ? (
            // THAY ĐỔI: Chuyển từ <button> sang <a> để dẫn link
            <a
              href="https://www.instagram.com/vee.2hand/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-gradient-to-r from-bronze-400 to-bronze-500 hover:from-bronze-500 hover:to-bronze-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg uppercase tracking-wider text-center"
            >
              CHAT VỚI SHOP
            </a>
          ) : (
            <button
              disabled
              className="bg-vee-300 text-vee-700 px-6 py-2 rounded-full text-sm font-medium cursor-not-allowed shadow-inner uppercase tracking-wider"
            >
              Đã có chủ
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
