// D:\workspace\project\vee-shop\src\components\ProductForm.jsx

import { Save, Upload, X } from "lucide-react";
import { useState } from "react";
// Import service upload ảnh đã có sẵn trong dự án của bạn
import { uploadImage } from "../firebase/services";

const ProductForm = ({ product, onSave, onCancel }) => {
  // THAY ĐỔI: Sử dụng imageUrls (array) thay vì imageUrl (string)
  const [formData, setFormData] = useState(
    product || {
      name: "",
      code: "",
      price: "",
      size: "",
      color: "",
      imageUrls: [], // Khởi tạo là mảng rỗng
      status: "available",
      category: "Nhẫn",
    }
  );

  // State quản lý preview (ảnh đã lưu hoặc ảnh đang chờ upload)
  const [imagePreviews, setImagePreviews] = useState(formData.imageUrls || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Tổng số ảnh tối đa
  const MAX_IMAGES = 3;

  const handleSubmit = async () => {
    // Validation
    if (
      !formData.name ||
      !formData.code ||
      !formData.price ||
      formData.imageUrls.length === 0 // Kiểm tra mảng ảnh không rỗng
    ) {
      alert("Vui lòng điền đầy đủ thông tin và tải lên ít nhất một ảnh!");
      return;
    }

    setIsSubmitting(true);

    try {
      await onSave({
        ...formData,
        // Dữ liệu được gửi lên không cần ID, AdminPage sẽ lấy ID từ editingProduct
        price: Number(formData.price),
        size: Number(formData.size),
      });
      // Alert ở AdminPage.jsx
    } catch (error) {
      console.error("Lỗi khi lưu:", error);
      alert("❌ Có lỗi xảy ra khi lưu sản phẩm!");
    } finally {
      setIsSubmitting(false);
    }
  };

  // HÀM MỚI: Xóa ảnh khỏi danh sách preview và formData
  const removeImage = (indexToRemove) => {
    // Cập nhật formData
    const newImageUrls = formData.imageUrls.filter(
      (_, index) => index !== indexToRemove
    );
    setFormData({ ...formData, imageUrls: newImageUrls });

    // Cập nhật preview
    const newImagePreviews = imagePreviews.filter(
      (_, index) => index !== indexToRemove
    );
    setImagePreviews(newImagePreviews);
  };

  // Hàm xử lý upload ảnh trực tiếp từ thiết bị lên Firebase Storage
  const handleFileChange = async (e) => {
    const newFiles = Array.from(e.target.files);
    const existingUrls = formData.imageUrls;

    // Logic khắc phục lỗi ghi đè: Chỉ lấy số lượng file có thể thêm vào (tối đa 3)
    const availableSlots = MAX_IMAGES - existingUrls.length;

    if (availableSlots <= 0) {
      alert(
        `Sản phẩm đã đủ ${MAX_IMAGES} ảnh. Vui lòng xóa bớt để thêm ảnh mới.`
      );
      e.target.value = null; // Reset input file
      return;
    }

    const filesToUpload = newFiles.slice(0, availableSlots);

    // Cập nhật preview tạm thời trước khi upload
    const tempPreviewUrls = filesToUpload.map((file) =>
      URL.createObjectURL(file)
    );
    setImagePreviews([...existingUrls, ...tempPreviewUrls]);

    setIsSubmitting(true);
    setUploadProgress(0);

    try {
      const uploadedUrls = [];
      for (let i = 0; i < filesToUpload.length; i++) {
        const file = filesToUpload[i];
        const url = await uploadImage(file);
        uploadedUrls.push(url);
        setUploadProgress(Math.round(((i + 1) / filesToUpload.length) * 100));
      }

      // THAY ĐỔI QUAN TRỌNG: Nối (append) các URL mới vào danh sách cũ
      setFormData({
        ...formData,
        imageUrls: [...existingUrls, ...uploadedUrls],
      });
      setImagePreviews([...existingUrls, ...uploadedUrls]);
      alert(`✅ Đã tải lên thành công ${uploadedUrls.length} ảnh mới!`);
      e.target.value = null; // Reset input file sau khi thành công
    } catch (error) {
      console.error("Lỗi khi tải ảnh:", error);
      alert("❌ Có lỗi xảy ra khi tải ảnh lên!");
      // Quay lại URL đã lưu nếu lỗi
      setFormData({ ...formData, imageUrls: product?.imageUrls || [] });
      setImagePreviews(product?.imageUrls || []);
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  };

  // Hàm xử lý dán URL ảnh chính (cho trường hợp không muốn upload file)
  const handleUrlPaste = (url) => {
    // Nếu dán link, ta chỉ coi đó là một ảnh duy nhất
    setFormData({ ...formData, imageUrls: url ? [url] : [] });
    setImagePreviews(url ? [url] : []);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-vee-50 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-bronze-400 to-bronze-500 text-white p-6 rounded-t-2xl flex items-center justify-between shadow-md">
          <div className="flex items-center space-x-2">
            <span className="text-2xl text-white">🦋</span>
            <h2 className="text-2xl font-bold font-heading">
              {product ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}
            </h2>
          </div>
          <button
            onClick={onCancel}
            className="hover:bg-white/20 p-2 rounded-full transition-colors"
            disabled={isSubmitting || uploadProgress > 0}
          >
            <X size={24} />
          </button>
        </div>

        {/* Form Content */}
        <div className="p-6 space-y-4">
          {/* Image Previews */}
          {imagePreviews.length > 0 && (
            <div className="flex flex-wrap justify-center mb-4 space-x-4">
              {imagePreviews.map((url, index) => (
                <div key={index} className="relative">
                  <img
                    src={url}
                    alt={`Preview ${index + 1}`}
                    className="w-20 h-20 object-cover rounded-md shadow-md border-2 border-bronze-300"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/200?text=Loi";
                    }}
                  />
                  {/* NÚT XÓA ẢNH */}
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold hover:bg-red-700 transition-colors shadow-lg z-30"
                    disabled={isSubmitting || uploadProgress > 0}
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Upload Progress Bar */}
          {uploadProgress > 0 && uploadProgress <= 100 && (
            <div className="w-full bg-vee-300 rounded-full h-2.5 mb-4">
              <div
                className="bg-bronze-500 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
              <p className="text-center text-xs text-vee-700 mt-1">
                Đang tải lên: {uploadProgress}%
              </p>
            </div>
          )}

          {/* File Upload Input */}
          <div>
            <label className="block text-sm font-medium text-vee-800 mb-2">
              <Upload size={16} className="inline mr-2 text-bronze-500" />
              Tải lên hình ảnh (Tối đa {MAX_IMAGES} ảnh, còn{" "}
              {MAX_IMAGES - formData.imageUrls.length} slot) *
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              disabled={
                isSubmitting ||
                uploadProgress > 0 ||
                formData.imageUrls.length >= MAX_IMAGES
              }
              className="w-full px-4 py-3 border-2 border-vee-300 rounded-xl focus:border-bronze-400 focus:outline-none transition file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-bronze-200 file:text-vee-800 hover:file:bg-bronze-300"
            />
            <p className="text-xs text-vee-600 mt-1">
              *Tải ảnh trực tiếp lên Firebase Storage
            </p>
          </div>

          {/* Alternative URL Input (Tùy chọn cho link ảnh) */}
          <div className="border-t border-vee-300 pt-4">
            <label className="block text-sm font-medium text-vee-800 mb-2">
              Hoặc dán URL ảnh chính (Nếu không muốn upload)
            </label>
            <input
              type="text"
              // Lấy giá trị của ảnh đầu tiên trong mảng để dán
              value={formData.imageUrls[0] || ""}
              onChange={(e) => handleUrlPaste(e.target.value)}
              placeholder="https://example.com/image.jpg"
              disabled={isSubmitting || uploadProgress > 0}
              className="w-full px-4 py-3 border-2 border-vee-300 rounded-xl focus:border-bronze-400 focus:outline-none transition"
            />
          </div>

          {/* GRID: Các trường khác giữ nguyên */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="col-span-1 sm:col-span-2">
              <label className="block text-sm font-medium text-vee-800 mb-2">
                Tên sản phẩm *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="VD: Nhẫn Hoa Nhũ Sakura"
                disabled={isSubmitting || uploadProgress > 0}
                className="w-full px-4 py-3 border-2 border-vee-300 rounded-xl focus:border-bronze-400 focus:outline-none transition"
              />
            </div>

            {/* Code */}
            <div>
              <label className="block text-sm font-medium text-vee-800 mb-2">
                Mã sản phẩm *
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value })
                }
                placeholder="VEE-R-001"
                disabled={isSubmitting || uploadProgress > 0}
                className="w-full px-4 py-3 border-2 border-vee-300 rounded-xl focus:border-bronze-400 focus:outline-none transition"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-vee-800 mb-2">
                Danh mục
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                disabled={isSubmitting || uploadProgress > 0}
                className="w-full px-4 py-3 border-2 border-vee-300 rounded-xl focus:border-bronze-400 focus:outline-none transition bg-white"
              >
                <option value="Nhẫn">Nhẫn</option>
                <option value="Dây chuyền">Dây chuyền</option>
                <option value="Vòng tay">Vòng tay</option>
                <option value="Bông tai">Bông tai</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-vee-800 mb-2">
                Giá (VNĐ) *
              </label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                placeholder="129000"
                disabled={isSubmitting || uploadProgress > 0}
                className="w-full px-4 py-3 border-2 border-vee-300 rounded-xl focus:border-bronze-400 focus:outline-none transition"
              />
            </div>

            {/* Size */}
            <div>
              <label className="block text-sm font-medium text-vee-800 mb-2">
                Size
              </label>
              <input
                type="number"
                value={formData.size}
                onChange={(e) =>
                  setFormData({ ...formData, size: e.target.value })
                }
                placeholder="5"
                disabled={isSubmitting || uploadProgress > 0}
                className="w-full px-4 py-3 border-2 border-vee-300 rounded-xl focus:border-bronze-400 focus:outline-none transition"
              />
            </div>

            {/* Color */}
            <div className="col-span-1 sm:col-span-2">
              <label className="block text-sm font-medium text-vee-800 mb-2">
                Màu sắc
              </label>
              <input
                type="text"
                value={formData.color}
                onChange={(e) =>
                  setFormData({ ...formData, color: e.target.value })
                }
                placeholder="VD: Vàng - Hồng"
                disabled={isSubmitting || uploadProgress > 0}
                className="w-full px-4 py-3 border-2 border-vee-300 rounded-xl focus:border-bronze-400 focus:outline-none transition"
              />
            </div>

            {/* Status */}
            <div className="col-span-1 sm:col-span-2">
              <label className="block text-sm font-medium text-vee-800 mb-2">
                Trạng thái
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    value="available"
                    checked={formData.status === "available"}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    disabled={isSubmitting || uploadProgress > 0}
                    className="w-5 h-5 text-bronze-500 border-vee-300 focus:ring-bronze-500"
                  />
                  <span className="text-vee-700">Còn hàng</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    value="sold"
                    checked={formData.status === "sold"}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    disabled={isSubmitting || uploadProgress > 0}
                    className="w-5 h-5 text-bronze-500 border-vee-300 focus:ring-bronze-500"
                  />
                  <span className="text-vee-700">Đã bán</span>
                </label>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              onClick={handleSubmit}
              // Vô hiệu hóa khi đang upload hoặc submit
              disabled={
                isSubmitting ||
                uploadProgress > 0 ||
                formData.imageUrls.length === 0
              }
              className={`flex-1 bg-gradient-to-r from-bronze-400 to-bronze-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2 uppercase tracking-wider ${
                isSubmitting ||
                uploadProgress > 0 ||
                formData.imageUrls.length === 0
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              <Save size={20} />
              <span>
                {isSubmitting
                  ? "Đang lưu..."
                  : uploadProgress > 0
                  ? `Đang tải ${uploadProgress}%`
                  : "LƯU SẢN PHẨM"}
              </span>
            </button>
            <button
              onClick={onCancel}
              disabled={isSubmitting || uploadProgress > 0}
              className="px-6 bg-vee-300 text-vee-700 py-3 rounded-xl font-medium hover:bg-vee-400 transition-colors disabled:opacity-50 uppercase tracking-wider"
            >
              HỦY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
