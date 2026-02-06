import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-lanna-brown text-secondary mt-16">
      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-lg font-bold text-primary-foreground">
                20
              </div>
              <h3 className="text-xl font-bold">ล้านนา 20</h3>
            </div>
            <p className="text-secondary/80 text-sm leading-relaxed">
              ร้านขายสินค้าคุณภาพราคาประหยัด ทุกชิ้นเพียง 20-25 บาท 
              สินค้าหลากหลาย ครบครัน ตอบโจทย์ทุกความต้องการ
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lanna-gold-light">ลิงก์ด่วน</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="text-secondary/80 hover:text-lanna-gold transition-colors">สินค้าทั้งหมด</Link></li>
              <li><Link to="/categories" className="text-secondary/80 hover:text-lanna-gold transition-colors">หมวดหมู่สินค้า</Link></li>
              <li><Link to="/how-to-order" className="text-secondary/80 hover:text-lanna-gold transition-colors">วิธีชำระเงิน</Link></li>
              <li><Link to="/contact" className="text-secondary/80 hover:text-lanna-gold transition-colors">ติดต่อร้าน</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-lanna-gold-light">หมวดหมู่ยอดนิยม</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products?category=kitchen" className="text-secondary/80 hover:text-lanna-gold transition-colors">อุปกรณ์ครัว</Link></li>
              <li><Link to="/products?category=home" className="text-secondary/80 hover:text-lanna-gold transition-colors">ของใช้ภายในบ้าน</Link></li>
              <li><Link to="/products?category=bathroom" className="text-secondary/80 hover:text-lanna-gold transition-colors">อุปกรณ์ห้องน้ำ</Link></li>
              <li><Link to="/products?category=kids" className="text-secondary/80 hover:text-lanna-gold transition-colors">ของใช้เด็ก / ของเล่น</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-lanna-gold-light">ติดต่อเรา</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-secondary/80">
                <Phone className="h-4 w-4 text-lanna-gold" />
                <span>087-5445184</span>
              </li>
              <li className="flex items-center gap-2 text-secondary/80">
                <Mail className="h-4 w-4 text-lanna-gold" />
                <span>lannana@Gmail.com</span>
              </li>
              <li className="flex items-start gap-2 text-secondary/80">
                <MapPin className="h-4 w-4 text-lanna-gold flex-shrink-0 mt-0.5" />
                <span>276/6 หมู่ 5 ตำบล ป่าแมต อำเภอ เมืองแพร่ แพร่</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary/20 mt-8 pt-8 text-center text-sm text-secondary/60">
          <p>© 2024 ล้านนา 20. สงวนลิขสิทธิ์ทั้งหมด</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
