import LogoPutih from "../assets/logoputih.png";
import { Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <div className="flex flex-wrap justify-center items-center text-white bg-blue-custom pt-14 ">
      <div className="w-full max-w-7xl px-6 md:grid md:grid-cols-4 items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <img src={LogoPutih} alt="Logo" className="h-30 lg:h-35" />

          <p className="max-w-sm text-sm text-center md:text-left lg:text-left">
            Marketplace terpercaya untuk menemukan produk berkualitas dengan
            transaksi aman dan cepat.
          </p>
          <div className="flex mt-5 mb-5 text-lg gap-8">
            <a href="#" aria-label="Instagram" className="icon-footer">
              f
            </a>
            <a href="#" aria-label="Facebook" className="icon-footer">
              f
            </a>
            <a href="#" aria-label="Twitter" className="icon-footer">
              𝕏
            </a>
          </div>
        </div>
        <div className="col-span-3 grid grid-cols-3 items-start md:justify-items-center text-xs md:text-base">
          <div className="footer-links">
            <h3 className="text-sm md:text-xl font-bold mb-4">Menu</h3>
            <ul className="space-y-3">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Product</a>
              </li>
              <li>
                <a href="#">Users</a>
              </li>
              <li>
                <a href="#">Data Product</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="text-sm md:text-xl font-bold mb-4">Bantuan</h3>
            <ul className="space-y-3">
              <li>
                <a href="#">Cara Belanja</a>
              </li>
              <li>
                <a href="#">FAQ</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="text-sm md:text-xl font-bold mb-4">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex gap-1 md:gap-3">
                <Mail size={20} /> support@gmail.com
              </li>
              <li className="flex gap-1 md:gap-3">
                <Phone size={20} /> +62 812 3456 7890
              </li>
              <li className="flex gap-1 md:gap-3">
                <MapPin size={20} /> Jakarta, Indonesia
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="w-full mt-6 pt-5 text-center border-t border-dark-custom">
        <p className="text-gray-500">© 2026 PASARAYA</p>
      </div>
    </div>
  );
}

export default Footer;
