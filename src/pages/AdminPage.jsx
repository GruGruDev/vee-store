import { Edit2, Home, LogOut, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from "../firebase/services";

// Khóa dùng để lưu trữ trạng thái đăng nhập trong localStorage
const ADMIN_LOGIN_KEY = "vee_admin_logged_in";
// Mật khẩu cứng
const ADMIN_PASSWORD = "234156789";

const AdminPage = () => {
  const [products, setProducts] = useState([]);
  // THAY ĐỔI LỚN: Khởi tạo trạng thái đăng nhập từ localStorage
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem(ADMIN_LOGIN_KEY) === "true"
  );
  const [password, setPassword] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  // THAY ĐỔI: Thêm state cho modal/dialog
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  // Load products
  useEffect(() => {
    if (isLoggedIn) {
      loadProducts();
    }
  }, [isLoggedIn]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error("Lỗi khi tải sản phẩm:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      // THAY ĐỔI: Lưu trạng thái đăng nhập vào localStorage khi thành công
      localStorage.setItem(ADMIN_LOGIN_KEY, "true");
      setIsLoggedIn(true);
      setPassword("");
    } else {
      alert("Sai mật khẩu!");
    }
  };

  // HÀM MỚI: Xử lý đăng xuất và xóa trạng thái khỏi localStorage
  const handleLogout = () => {
    localStorage.removeItem(ADMIN_LOGIN_KEY);
    setIsLoggedIn(false);
    setProducts([]);
  };

  const handleSaveProduct = async (product) => {
    try {
      if (editingProduct) {
        // FIX LỖI: Luôn sử dụng ID từ editingProduct (nguồn dữ liệu đáng tin cậy)
        const idToUpdate = editingProduct.id;

        // Update existing product: product là payload không có ID, ID được lấy từ editingProduct
        await updateProduct(idToUpdate, product);

        // Cập nhật Product trong local state với ID chính xác
        setProducts(
          products.map((p) =>
            p.id === idToUpdate ? { ...product, id: idToUpdate } : p
          )
        );
        alert("✅ Đã cập nhật sản phẩm!");
      } else {
        // Create new product
        const newId = await createProduct(product);
        setProducts([{ ...product, id: newId }, ...products]);
        alert("✅ Đã thêm sản phẩm mới!");
      }
      setShowForm(false);
      setEditingProduct(null);
    } catch (error) {
      console.error("Lỗi:", error);
      alert("❌ Có lỗi xảy ra!");
    }
  };

  const handleDeleteProduct = async (id) => {
    // THAY ĐỔI: Thay thế window.confirm bằng logic state
    if (id) {
      try {
        await deleteProduct(id);
        setProducts(products.filter((p) => p.id !== id));
        alert("✅ Đã xóa sản phẩm!");
        setShowDeleteConfirm(null); // Đóng modal sau khi xóa
      } catch (error) {
        console.error("Lỗi:", error);
        alert("❌ Không thể xóa sản phẩm!");
      }
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Login Screen
  if (!isLoggedIn) {
    return (
      // THAY ĐỔI: Nền chuyển sang gradient vee-50 và vee-100
      <div className="min-h-screen bg-gradient-to-br from-vee-50 to-vee-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            {/* THAY ĐỔI: Màu icon bướm là bronze-400 */}
            <div className="text-6xl mb-4 animate-pulse text-bronze-400">
              🦋
            </div>
            <h1
              // THAY ĐỔI: Chữ là vee-900, dùng font-heading
              className="text-3xl font-bold text-vee-900 mb-2 font-heading"
            >
              VEE Admin
            </h1>
            {/* THAY ĐỔI: Chữ là vee-700 */}
            <p className="text-vee-700 font-body">
              Đăng nhập để quản lý sản phẩm
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-vee-700 mb-2">
                Mật khẩu
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleLogin()}
                placeholder="Nhập mật khẩu"
                // THAY ĐỔI: Border và focus input
                className="w-full px-4 py-3 border-2 border-vee-300 rounded-xl focus:border-bronze-400 focus:outline-none transition"
              />
            </div>

            <button
              onClick={handleLogin}
              // THAY ĐỔI: Nút đăng nhập là gradient bronze
              className="w-full bg-gradient-to-r from-bronze-400 to-bronze-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all uppercase tracking-wider"
            >
              ĐĂNG NHẬP
            </button>

            <a
              href="/"
              // THAY ĐỔI: Màu chữ vee-700, hover bronze-400
              className="block text-center text-vee-700 hover:text-bronze-400 transition-colors font-body"
            >
              ← Quay về trang chủ
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    // THAY ĐỔI: Nền là gradient vee-50 và vee-100
    <div className="min-h-screen bg-gradient-to-br from-vee-50 to-vee-100">
      {/* Header */}
      <header className="bg-vee-100/80 backdrop-blur-md shadow-md sticky top-0 z-40 border-b border-vee-300">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-3xl animate-pulse text-bronze-400">🦋</span>
            <h1
              // THAY ĐỔI: Chữ là vee-900, dùng font-heading
              className="text-2xl font-bold text-vee-900 font-heading"
            >
              VEE Admin
            </h1>
          </div>

          <div className="flex items-center space-x-3">
            <a
              href="/"
              // THAY ĐỔI: Màu trung tính vee-300, hover vee-400
              className="flex items-center space-x-2 px-4 py-2 bg-vee-300 hover:bg-vee-400 rounded-xl transition-colors text-vee-800"
            >
              <Home size={18} />
              <span>Trang chủ</span>
            </a>
            <button
              onClick={handleLogout} // Đã đổi sang hàm handleLogout mới
              // THAY ĐỔI: Màu đăng xuất (vẫn nên dùng màu cảnh báo nhưng là tông đỏ/nâu tối)
              className="flex items-center space-x-2 px-4 py-2 bg-red-800/10 hover:bg-red-800/20 text-red-800 rounded-xl transition-colors"
            >
              <LogOut size={18} />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Products (Dùng bronze) */}
          <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-bronze-400">
            <p className="text-vee-700 text-sm mb-1">Tổng sản phẩm</p>
            <p className="text-3xl font-bold text-vee-900">{products.length}</p>
          </div>
          {/* Available (Dùng green/vee-600) */}
          <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-green-600">
            <p className="text-vee-700 text-sm mb-1">Còn hàng</p>
            <p className="text-3xl font-bold text-vee-900">
              {products.filter((p) => p.status === "available").length}
            </p>
          </div>
          {/* Sold (Dùng vee-500) */}
          <div className="bg-white rounded-xl shadow-sm p-6 border-l-4 border-vee-500">
            <p className="text-vee-700 text-sm mb-1">Đã bán</p>
            <p className="text-3xl font-bold text-vee-900">
              {products.filter((p) => p.status === "sold").length}
            </p>
          </div>
        </div>

        {/* Add Button */}
        <div className="mb-6">
          <button
            onClick={() => {
              setEditingProduct(null);
              setShowForm(true);
            }}
            // THAY ĐỔI: Chuyển sang gradient bronze
            className="bg-gradient-to-r from-bronze-400 to-bronze-500 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all flex items-center space-x-2 uppercase tracking-wider"
          >
            <Plus size={20} />
            <span>Thêm sản phẩm mới</span>
          </button>
        </div>

        {/* Products Table */}
        {loading ? (
          <div className="text-center py-12">
            {/* THAY ĐỔI: Màu loading spin */}
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-bronze-400 border-t-transparent"></div>
            <p className="text-vee-700 mt-4">Đang tải...</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-vee-300">
            <div className="overflow-x-auto">
              <table className="w-full">
                {/* THAY ĐỔI: Thead nền là vee-200 */}
                <thead className="bg-vee-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-vee-800 font-body">
                      Hình ảnh
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-vee-800 font-body">
                      Tên
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-vee-800 font-body">
                      Mã
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-vee-800 font-body">
                      Giá
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-vee-800 font-body">
                      Trạng thái
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-vee-800 font-body">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-vee-200">
                  {products.map((product) => (
                    <tr
                      key={product.id}
                      className="hover:bg-vee-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <img
                          // SỬA: Lấy ảnh đầu tiên từ mảng imageUrls, hoặc imageUrl cũ làm fallback
                          src={
                            Array.isArray(product.imageUrls) &&
                            product.imageUrls.length > 0
                              ? product.imageUrls[0]
                              : product.imageUrl
                          }
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-lg border border-vee-200"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-vee-900 font-body">
                          {product.name}
                        </p>
                        <p className="text-sm text-vee-600 font-body">
                          Size: {product.size} • {product.color}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-vee-700 font-body">
                        {product.code}
                      </td>
                      {/* THAY ĐỔI: Giá là bronze-600 */}
                      <td className="px-6 py-4 text-bronze-600 font-semibold font-body">
                        {product.price?.toLocaleString("vi-VN")}₫
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            product.status === "available"
                              ? "bg-green-100 text-green-700" // Giữ xanh lá cho status Còn hàng
                              : "bg-vee-300 text-vee-800" // THAY ĐỔI: Màu đã bán là tông vee
                          }`}
                        >
                          {product.status === "available"
                            ? "Còn hàng"
                            : "Đã bán"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEditProduct(product)}
                            // THAY ĐỔI: Màu chỉnh sửa là bronze
                            className="p-2 bg-bronze-100 hover:bg-bronze-200 text-bronze-600 rounded-lg transition-colors"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button
                            // THAY ĐỔI: Thay thế window.confirm bằng modal state
                            onClick={() => setShowDeleteConfirm(product.id)}
                            // THAY ĐỔI: Màu xóa là đỏ/nâu
                            className="p-2 bg-red-800/10 hover:bg-red-800/20 text-red-800 rounded-lg transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {products.length === 0 && !loading && (
          <div className="text-center py-12 bg-white rounded-2xl mt-6 border border-vee-300">
            <div className="text-6xl mb-4 text-bronze-400">🦋</div>
            <p className="text-vee-700 font-body">
              Chưa có sản phẩm nào. Hãy thêm sản phẩm đầu tiên!
            </p>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <ProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}

      {/* Delete Confirmation Modal (Tùy chỉnh để thay thế window.confirm) */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 text-center border-t-4 border-red-500">
            <h3 className="text-xl font-bold font-heading text-red-700 mb-3">
              Xác nhận Xóa
            </h3>
            <p className="text-vee-800 mb-6">
              Bạn có chắc muốn xóa sản phẩm này không? Thao tác này không thể
              hoàn tác.
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => handleDeleteProduct(showDeleteConfirm)}
                className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full font-medium transition-colors"
              >
                Xóa
              </button>
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-6 py-2 bg-vee-300 hover:bg-vee-400 text-vee-800 rounded-full font-medium transition-colors"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
