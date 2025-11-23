import ProductCard from "./ProductCard";

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return (
      <div className="text-center py-16">
        {/* THAY ĐỔI: Chuyển màu Loading Spin từ pink-400 sang bronze-400 */}
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-bronze-400 border-t-transparent"></div>
        {/* THAY ĐỔI: Màu chữ loading sang vee-700 */}
        <p className="text-vee-700 mt-4 font-body">Đang tải sản phẩm...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        {/* THAY ĐỔI: Màu icon bướm sang bronze-400 */}
        <div className="text-6xl mb-4 text-bronze-400">🦋</div>
        {/* THAY ĐỔI: Màu chữ sang vee-700 */}
        <p className="text-vee-700 text-lg font-body">
          Không tìm thấy sản phẩm nào
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
