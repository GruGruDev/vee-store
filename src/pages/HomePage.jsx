// src/pages/HomePage.jsx

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ProductGrid from "../components/ProductGrid";
import { getAllProducts } from "../firebase/services";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  // Load products from Firebase
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getAllProducts();
      setProducts(data);
      setFilteredProducts(data);
    } catch (error) {
      console.error("Lỗi khi tải sản phẩm:", error);
      // FIX LỖI: Loại bỏ Mock Data. Nếu có lỗi, set sản phẩm về mảng rỗng để hiển thị lỗi "Không tìm thấy sản phẩm nào".
      setProducts([]);
      setFilteredProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter and search
  useEffect(() => {
    let filtered = products;

    // Filter by status
    if (filter !== "all") {
      filtered = filtered.filter((p) => p.status === filter);
    }

    // Search
    if (searchTerm) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.color.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [filter, searchTerm, products]);

  return (
    // THAY ĐỔI: Nền chuyển sang gradient vee-50 và vee-100
    <div className="min-h-screen bg-gradient-to-br from-vee-50 to-vee-100">
      <Header />

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2
            // THAY ĐỔI: Chữ là vee-900, dùng font-heading
            className="text-5xl font-bold text-vee-900 mb-4 font-heading"
          >
            <span className="inline-block mr-3 animate-float">
              {/* Giữ logo, giả định ảnh logo có màu bronze/vee */}
              <img
                src="/logo-butterfly.png"
                alt="Butterfly Logo"
                className="w-12 h-12 object-contain"
              />
            </span>
            Trang Sức VEE
            <span
              // THAY ĐỔI: Màu sub-heading là bronze-500
              className="block text-bronze-500 mt-2 text-3xl font-body font-normal italic"
            >
              Nhẹ Nhàng & Độc Bản
            </span>
          </h2>
          {/* THAY ĐỔI: Màu chữ vee-700 */}
          <p className="text-vee-700 text-lg mb-8 max-w-2xl mx-auto font-body">
            Mỗi món đồ chỉ có duy nhất một chiếc, mang đến vẻ đẹp cổ điển và
            tinh tế.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search
                // THAY ĐỔI: Icon Search là bronze-400
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-bronze-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                // THAY ĐỔI: Viền, focus và nền input
                className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-vee-300 focus:border-bronze-400 focus:outline-none bg-vee-50/90 backdrop-blur-sm transition"
              />
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex justify-center space-x-3 mb-12 font-body">
            <button
              onClick={() => setFilter("all")}
              className={`px-6 py-2 rounded-full font-medium transition-all uppercase tracking-wider ${
                filter === "all"
                  ? // THAY ĐỔI: Nút active là gradient bronze
                    "bg-gradient-to-r from-bronze-400 to-bronze-500 text-white shadow-md"
                  : // THAY ĐỔI: Nút inactive
                    "bg-white text-vee-700 hover:bg-vee-200 border border-vee-300"
              }`}
            >
              Tất cả ({products.length})
            </button>
            <button
              onClick={() => setFilter("available")}
              className={`px-6 py-2 rounded-full font-medium transition-all uppercase tracking-wider ${
                filter === "available"
                  ? "bg-gradient-to-r from-bronze-400 to-bronze-500 text-white shadow-md"
                  : "bg-white text-vee-700 hover:bg-vee-200 border border-vee-300"
              }`}
            >
              Còn hàng (
              {products.filter((p) => p.status === "available").length})
            </button>
            <button
              onClick={() => setFilter("sold")}
              className={`px-6 py-2 rounded-full font-medium transition-all uppercase tracking-wider ${
                filter === "sold"
                  ? "bg-gradient-to-r from-bronze-400 to-bronze-500 text-white shadow-md"
                  : "bg-white text-vee-700 hover:bg-vee-200 border border-vee-300"
              }`}
            >
              Đã bán ({products.filter((p) => p.status === "sold").length})
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <ProductGrid products={filteredProducts} loading={loading} />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-16 px-4 bg-vee-100/70 border-t border-vee-300"
      >
        {" "}
        {/* THAY ĐỔI: Nền About Section */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            {/* Giả định ảnh logo có màu bronze/vee */}
            <img
              src="/logo-butterfly.png"
              alt="Butterfly Logo"
              className="w-14 h-14 object-contain"
            />
          </div>
          {/* THAY ĐỔI: Chữ là vee-900, dùng font-heading */}
          <h3 className="text-3xl font-bold text-vee-900 mb-4 font-heading">
            Về VEE
          </h3>
          {/* THAY ĐỔI: Chữ là vee-700 */}
          <p className="text-vee-700 text-lg leading-relaxed font-body">
            VEE là thương hiệu trang sức vintage chuyên về những món đồ độc đáo,
            chỉ có duy nhất một chiếc. Mỗi sản phẩm được tuyển chọn kỹ lưỡng với
            phong cách cổ điển, tinh tế và sang trọng. Chúng tôi tin rằng mỗi
            người đều xứng đáng có một món trang sức độc nhất vô nhị, phản ánh
            cá tính riêng của họ.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
