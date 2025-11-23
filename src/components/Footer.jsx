import { Facebook, Instagram, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      // THAY ĐỔI: Nền là màu beige sáng (vee-100) hoặc dùng gradient
      // Dùng bg-vee-100 và loại bỏ backdrop-blur
      className="bg-vee-100 mt-20 py-12 px-4 border-t border-vee-300"
      id="contact"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
              <div className="w-8 h-8 animate-pulse">
                <img
                  src="/logo-butterfly.png"
                  alt="Butterfly Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <h3
                // THAY ĐỔI: Màu chữ logo là bronze-500 và dùng font-heading
                className="text-2xl font-bold font-heading text-bronze-500"
              >
                VEE
              </h3>
            </div>
            {/* THAY ĐỔI: Màu chữ là vee-700 */}
            <p className="text-vee-700 mb-4 font-body text-sm">
              Trang sức độc bản mang vẻ đẹp cổ điển
              <br />
              Được tuyển chọn thủ công
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            {/* THAY ĐỔI: Tiêu đề là vee-900, thêm font-body và uppercase */}
            <h4 className="font-semibold text-vee-900 mb-4 font-body uppercase tracking-wider">
              Liên kết nhanh
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#products"
                  // THAY ĐỔI: Màu chữ là vee-700, hover là bronze-400
                  className="text-vee-700 hover:text-bronze-400 transition-colors"
                >
                  Sản phẩm
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-vee-700 hover:text-bronze-400 transition-colors"
                >
                  Về VEE
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-vee-700 hover:text-bronze-400 transition-colors"
                >
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-right">
            {/* THAY ĐỔI: Tiêu đề là vee-900, thêm font-body và uppercase */}
            <h4 className="font-semibold text-vee-900 mb-4 font-body uppercase tracking-wider">
              Liên hệ
            </h4>
            {/* THAY ĐỔI: Màu chữ là vee-700 */}
            <div className="space-y-2 text-vee-700">
              <div className="flex items-center justify-center md:justify-end space-x-2">
                {/* THAY ĐỔI: Icon mail là bronze-400 */}
                <Mail size={18} className="text-bronze-400" />
                <span>vee.store@gmail.com</span>
              </div>
              <div className="flex items-center justify-center md:justify-end space-x-2">
                {/* THAY ĐỔI: Icon phone là bronze-400 */}
                <Phone size={18} className="text-bronze-400" />
                <span>092.143.6708</span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="flex justify-center space-x-6 mb-6 pb-6 border-b border-vee-300">
          <a
            href="https://www.instagram.com/vee.2hand/"
            target="_blank"
            rel="noopener noreferrer"
            // THAY ĐỔI: Nền là vee-300, icon là bronze-400
            className="w-10 h-10 bg-vee-300 rounded-full flex items-center justify-center hover:bg-vee-400 transition-colors"
          >
            <Instagram size={20} className="text-bronze-600" />
          </a>
          <a
            href="https://www.facebook.com/thuyvy234"
            target="_blank"
            rel="noopener noreferrer"
            // THAY ĐỔI: Nền là vee-300, icon là bronze-400
            className="w-10 h-10 bg-vee-300 rounded-full flex items-center justify-center hover:bg-vee-400 transition-colors"
          >
            {/* Dùng màu bronze cho icon Facebook để đồng bộ */}
            <Facebook size={20} className="text-bronze-600" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center">
          {/* THAY ĐỔI: Màu chữ vee-700 */}
          <p className="text-vee-700 text-sm">
            © {currentYear} VEE Jewelry. Made with 🦋 in Vietnam
          </p>
          {/* THAY ĐỔI: Màu chữ vee-500 */}
          <p className="text-vee-500 text-xs mt-2">
            Tất cả sản phẩm đều độc nhất vô nhị
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
