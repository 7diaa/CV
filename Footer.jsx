import React from 'react';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';
import logo from '../assets/alzomor_logo.png';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img src={logo} alt="Alzomor Logo" className="h-10 w-10" />
              <div>
                <h3 className="logo-text text-xl font-bold">Alzomor</h3>
                <p className="text-sm opacity-80">البن والعسل اليمني</p>
              </div>
            </div>
            <p className="text-sm opacity-80 mb-4">
              متجرك الموثوق للحصول على أجود أنواع البن والعسل اليمني الأصيل. 
              نفخر بتقديم منتجات طبيعية 100% من أفضل المناطق اليمنية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="opacity-80 hover:opacity-100 transition-opacity">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#products" className="opacity-80 hover:opacity-100 transition-opacity">
                  المنتجات
                </a>
              </li>
              <li>
                <a href="#about" className="opacity-80 hover:opacity-100 transition-opacity">
                  من نحن
                </a>
              </li>
              <li>
                <a href="#contact" className="opacity-80 hover:opacity-100 transition-opacity">
                  اتصل بنا
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">منتجاتنا</h4>
            <ul className="space-y-2 text-sm">
              <li className="opacity-80">بن يمني خولاني</li>
              <li className="opacity-80">بن يمني حراز</li>
              <li className="opacity-80">عسل سدر يمني</li>
              <li className="opacity-80">عسل سمر يمني</li>
              <li className="opacity-80">عسل مجرى يمني</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">تواصل معنا</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4" />
                <span className="opacity-80">784464026</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4" />
                <span className="opacity-80">abasm5820@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4" />
                <span className="opacity-80">اليمن</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm opacity-80 mb-4 md:mb-0">
              <p className="flex items-center">
                صنع بـ <Heart className="h-4 w-4 mx-1 text-red-400" /> في اليمن
              </p>
            </div>
            <div className="text-sm opacity-80">
              <p>&copy; 2024 Alzomor. جميع الحقوق محفوظة.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

