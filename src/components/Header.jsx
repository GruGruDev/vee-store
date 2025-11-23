import { Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    // THAY ĐỔI: Nền trắng kem ấm áp, loại bỏ backdrop-blur nếu không cần thiết
    // Có thể dùng bg-vee-50/90 để giữ độ trong mờ tinh tế hơn
    <header className="bg-vee-50/90 backdrop-blur-sm shadow-md sticky top-0 z-50 border-b border-vee-300">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 animate-pulse group-hover:animate-float">
              <img
                src="/logo-butterfly.png"
                alt="Butterfly Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <h1
              // GỘP TẤT CẢ CLASS VÀO ĐÂY (chỉ dùng một lần className)
              className="text-3xl font-bold font-heading text-bronze-500 transition-all hover:scale-105"
              // Loại bỏ style={{ fontFamily: "Georgia, serif" }} vì đã dùng font-heading
            >
              VEE
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {" "}
            {/* Tăng khoảng cách cho cảm giác thoáng, sang trọng hơn */}
            <Link
              to="/"
              // THAY ĐỔI: Màu chữ chính là Nâu gần đen (vee-900), hover là Bronze
              className="text-vee-900 hover:text-bronze-400 transition-colors font-body font-medium uppercase tracking-wider" // Thêm uppercase và tracking
            >
              Sản phẩm
            </Link>
            <a
              href="#about"
              className="text-vee-900 hover:text-bronze-400 transition-colors font-body font-medium uppercase tracking-wider"
            >
              Về chúng tôi
            </a>
            <a
              href="#contact"
              className="text-vee-900 hover:text-bronze-400 transition-colors font-body font-medium uppercase tracking-wider"
            >
              Liên hệ
            </a>
            <Link
              to="/admin"
              // THAY ĐỔI: Màu admin (dùng vee-700/800 để ẩn đi một chút)
              className="text-vee-700 hover:text-vee-900 transition-colors text-sm"
            >
              Admin
            </Link>
          </nav>

          {/* Social Icons (Thêm Icon Cart/User) */}
          <div className="flex items-center space-x-4">
            {/* THAY ĐỔI: Đưa icon về màu trung tính (vee-700) hoặc bronze */}
            <a
              href="https://www.instagram.com/vee.2hand/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-vee-700 hover:text-bronze-400 cursor-pointer hover:scale-110 transition-transform"
            >
              <Instagram size={20} />{" "}
              {/* Giảm size icon một chút cho tinh tế */}
            </a>
            <a
              href="https://www.facebook.com/thuyvy234"
              target="_blank"
              rel="noopener noreferrer"
              // THAY ĐỔI: Chuyển Facebook icon từ màu xanh sang màu neutral/bronze
              className="text-vee-700 hover:text-bronze-400 cursor-pointer hover:scale-110 transition-transform"
            >
              <Facebook size={20} />
            </a>
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="md:hidden flex items-center justify-center space-x-6 mt-4 border-t border-vee-200 pt-4">
          <Link
            to="/"
            className="text-vee-900 hover:text-bronze-400 transition-colors text-sm font-medium"
          >
            Sản phẩm
          </Link>
          <a
            href="#about"
            className="text-vee-900 hover:text-bronze-400 transition-colors text-sm font-medium"
          >
            Về chúng tôi
          </a>
          <a
            href="#contact"
            className="text-vee-900 hover:text-bronze-400 transition-colors text-sm font-medium"
          >
            Liên hệ
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
