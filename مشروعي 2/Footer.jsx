import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <img 
              src="/src/assets/al-zumar-logo.png" 
              alt="الزمر" 
              className="h-12 w-auto mb-4 filter brightness-0 invert"
            />
            <p className="text-gray-300 mb-4">
              نقدم لكم أجود أنواع البن والعسل اليمني الأصيل مع ضمان الجودة والأصالة
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="#" className="text-gray-300 hover:text-amber-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-amber-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-amber-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-amber-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-amber-400 transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-amber-400 transition-colors">
                  المنتجات
                </Link>
              </li>
              <li>
                <Link to="/products?category=coffee" className="text-gray-300 hover:text-amber-400 transition-colors">
                  البن اليمني
                </Link>
              </li>
              <li>
                <Link to="/products?category=honey" className="text-gray-300 hover:text-amber-400 transition-colors">
                  العسل اليمني
                </Link>
              </li>
              <li>
                <Link to="/offers" className="text-gray-300 hover:text-amber-400 transition-colors">
                  العروض
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-amber-400 transition-colors">
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold mb-4">خدمة العملاء</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-amber-400 transition-colors">
                  اتصل بنا
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-300 hover:text-amber-400 transition-colors">
                  الشحن والتوصيل
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-300 hover:text-amber-400 transition-colors">
                  الإرجاع والاستبدال
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-amber-400 transition-colors">
                  الأسئلة الشائعة
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-amber-400 transition-colors">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-300 hover:text-amber-400 transition-colors">
                  الشروط والأحكام
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">تواصل معنا</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-amber-400 mr-3" />
                <a 
                  href="https://wa.me/967784464026" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-amber-400 transition-colors"
                >
                  +967 78 446 4026
                </a>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-amber-400 mr-3" />
                <span className="text-gray-300">info@alzumar.sa</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-amber-400 mr-3" />
                <span className="text-gray-300">الرياض، المملكة العربية السعودية</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-6">
              <h4 className="font-medium mb-3">طرق الدفع المقبولة</h4>
              <div className="flex gap-2">
                <div className="bg-white px-3 py-2 rounded text-xs font-medium text-gray-900">مدى</div>
                <div className="bg-white px-3 py-2 rounded text-xs font-medium text-gray-900">Apple Pay</div>
                <div className="bg-white px-3 py-2 rounded text-xs font-medium text-gray-900">STC Pay</div>
              </div>
            </div>

            {/* Shipping Partners */}
            <div className="mt-6">
              <h4 className="font-medium mb-3">شركاء الشحن</h4>
              <div className="flex gap-2">
                <div className="bg-gray-800 px-3 py-2 rounded text-xs font-medium">سمسا</div>
                <div className="bg-gray-800 px-3 py-2 rounded text-xs font-medium">أرامكس</div>
                <div className="bg-gray-800 px-3 py-2 rounded text-xs font-medium">زاجل</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 الزمر. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">مدعوم بـ</span>
              <div className="flex gap-2">
                <span className="text-xs bg-gray-800 px-2 py-1 rounded">React</span>
                <span className="text-xs bg-gray-800 px-2 py-1 rounded">Tailwind CSS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

