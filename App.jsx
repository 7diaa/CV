import React, { useState } from 'react';
import './App.css';

// Simple components without external dependencies
const Header = ({ cartCount, onCartClick }) => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
    <div className="container mx-auto px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center">
          <span className="text-white font-bold">A</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-green-800">Alzomor</h1>
          <p className="text-xs text-gray-600">البن والعسل اليمني</p>
        </div>
      </div>
      
      <nav className="hidden md:flex space-x-6">
        <a href="#home" className="text-gray-700 hover:text-green-800">الرئيسية</a>
        <a href="#products" className="text-gray-700 hover:text-green-800">المنتجات</a>
        <a href="#about" className="text-gray-700 hover:text-green-800">من نحن</a>
        <a href="#contact" className="text-gray-700 hover:text-green-800">اتصل بنا</a>
      </nav>
      
      <button 
        onClick={onCartClick}
        className="bg-green-800 text-white px-4 py-2 rounded-lg relative"
      >
        🛒 السلة
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </header>
);

const Hero = () => (
  <section id="home" className="min-h-screen bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white">
    <div className="text-center max-w-4xl mx-auto px-4">
      <h1 className="text-6xl font-bold mb-4">Alzomor</h1>
      <h2 className="text-3xl mb-6">الزمر - البن والعسل اليمني الأصيل</h2>
      <p className="text-xl mb-8 max-w-2xl mx-auto">
        اكتشف نكهات اليمن الأصيلة مع أجود أنواع البن والعسل اليمني المنتقى بعناية
      </p>
      <button 
        onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
        className="bg-green-800 hover:bg-green-900 text-white px-8 py-3 rounded-lg text-lg transition-colors"
      >
        تسوق الآن
      </button>
    </div>
  </section>
);

const ProductCard = ({ product, onAddToCart }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
    <div className="h-48 bg-gray-200 flex items-center justify-center">
      <span className="text-4xl">{product.category === 'coffee' ? '☕' : '🍯'}</span>
    </div>
    <div className="p-4">
      <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
      <p className="text-gray-600 text-sm mb-3">{product.description}</p>
      <div className="flex items-center justify-between mb-4">
        <span className="text-2xl font-bold text-green-800">{product.price} ريال</span>
        <div className="flex items-center">
          {'⭐'.repeat(product.rating)}
          <span className="text-sm text-gray-500 ml-1">({product.reviews})</span>
        </div>
      </div>
      <button 
        onClick={() => onAddToCart(product)}
        className="w-full bg-green-800 hover:bg-green-900 text-white py-2 rounded-lg transition-colors"
      >
        أضف للسلة
      </button>
    </div>
  </div>
);

const Products = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const products = [
    {
      id: 1,
      name: 'بن يمني خولاني فاخر',
      description: 'بن يمني أصيل من منطقة خولان، محمص طازج بدرجة متوسطة',
      price: 120,
      category: 'coffee',
      rating: 5,
      reviews: 24
    },
    {
      id: 2,
      name: 'عسل سدر يمني دوعني',
      description: 'عسل سدر طبيعي 100% من منطقة دوعن، غني بالفوائد الصحية',
      price: 200,
      category: 'honey',
      rating: 5,
      reviews: 18
    },
    {
      id: 3,
      name: 'بن يمني حراز',
      description: 'بن من منطقة حراز المشهورة، نكهة مميزة وعطر فواح',
      price: 100,
      category: 'coffee',
      rating: 4,
      reviews: 32
    },
    {
      id: 4,
      name: 'عسل سمر يمني',
      description: 'عسل سمر طبيعي من الجبال اليمنية، طعم مميز وفوائد عظيمة',
      price: 180,
      category: 'honey',
      rating: 5,
      reviews: 15
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">منتجاتنا المميزة</h2>
          <p className="text-lg text-gray-600">اختر من مجموعة متنوعة من أجود أنواع البن والعسل اليمني</p>
        </div>
        
        <div className="flex justify-center mb-8 space-x-4">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-2 rounded-lg ${selectedCategory === 'all' ? 'bg-green-800 text-white' : 'bg-white text-gray-700'}`}
          >
            جميع المنتجات
          </button>
          <button
            onClick={() => setSelectedCategory('coffee')}
            className={`px-6 py-2 rounded-lg ${selectedCategory === 'coffee' ? 'bg-green-800 text-white' : 'bg-white text-gray-700'}`}
          >
            ☕ البن
          </button>
          <button
            onClick={() => setSelectedCategory('honey')}
            className={`px-6 py-2 rounded-lg ${selectedCategory === 'honey' ? 'bg-green-800 text-white' : 'bg-white text-gray-700'}`}
          >
            🍯 العسل
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="py-16 bg-white">
    <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">من نحن</h2>
        <p className="text-lg text-gray-600 mb-8">
          الزمر هو متجرك الموثوق للحصول على أجود أنواع البن والعسل اليمني الأصيل. 
          نحن نفخر بتقديم منتجات طبيعية 100% منتقاة بعناية من أفضل المناطق اليمنية.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="text-center">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold mb-2">جودة مضمونة</h3>
            <p className="text-gray-600">نختار أجود المنتجات من أفضل المناطق اليمنية</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🌿</div>
            <h3 className="text-xl font-semibold mb-2">طبيعي 100%</h3>
            <p className="text-gray-600">منتجات طبيعية خالية من المواد الحافظة</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2">توصيل سريع</h3>
            <p className="text-gray-600">نوصل منتجاتنا بسرعة وأمان</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">تواصل معنا</h2>
            <p className="text-lg text-gray-600">نحن هنا لخدمتك. تواصل معنا لأي استفسار</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="الاسم الكامل"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                required
              />
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                required
              />
              <input
                type="tel"
                placeholder="رقم الهاتف"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                required
              />
              <textarea
                placeholder="رسالتك..."
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg"
                required
              />
              <button
                type="submit"
                className="w-full bg-green-800 hover:bg-green-900 text-white py-3 rounded-lg transition-colors"
              >
                إرسال الرسالة
              </button>
            </form>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="text-2xl">📞</div>
                <div>
                  <h3 className="font-semibold">رقم الهاتف</h3>
                  <p className="text-gray-600">784464026</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-2xl">📧</div>
                <div>
                  <h3 className="font-semibold">البريد الإلكتروني</h3>
                  <p className="text-gray-600">abasm5820@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-2xl">📍</div>
                <div>
                  <h3 className="font-semibold">الموقع</h3>
                  <p className="text-gray-600">اليمن</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) => {
  const [customerInfo, setCustomerInfo] = useState({
    name: '', phone: '', email: '', address: '', notes: ''
  });

  const calculateTotal = () => cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert('السلة فارغة!');
      return;
    }
    alert('تم تأكيد طلبك بنجاح! سنتواصل معك قريباً.');
    onClearCart();
    setCustomerInfo({ name: '', phone: '', email: '', address: '', notes: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-2xl font-bold">🛒 سلة التسوق</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
        </div>

        <div className="p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="text-xl font-semibold mb-2">السلة فارغة</h3>
              <p className="text-gray-600 mb-6">أضف بعض المنتجات لتبدأ التسوق</p>
              <button onClick={onClose} className="bg-green-800 text-white px-6 py-2 rounded-lg">
                تصفح المنتجات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">المنتجات ({cartItems.length})</h3>
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-gray-600">{item.price} ريال</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="bg-gray-200 px-2 py-1 rounded"
                            disabled={item.quantity <= 1}
                          >
                            -
                          </button>
                          <span className="px-3">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="bg-gray-200 px-2 py-1 rounded"
                          >
                            +
                          </button>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-red-500 px-2 py-1"
                          >
                            حذف
                          </button>
                        </div>
                      </div>
                      <div className="text-right mt-2">
                        <span className="font-semibold">{item.price * item.quantity} ريال</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 bg-green-50 p-4 rounded-lg">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>المجموع الكلي:</span>
                    <span className="text-green-800">{calculateTotal()} ريال</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold mb-4">معلومات العميل</h3>
                  <form onSubmit={handlePlaceOrder} className="space-y-4">
                    <input
                      type="text"
                      placeholder="الاسم الكامل *"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="رقم الهاتف *"
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      required
                    />
                    <input
                      type="email"
                      placeholder="البريد الإلكتروني"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                    <textarea
                      placeholder="العنوان الكامل *"
                      rows={3}
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      required
                    />
                    <textarea
                      placeholder="ملاحظات إضافية"
                      rows={2}
                      value={customerInfo.notes}
                      onChange={(e) => setCustomerInfo({...customerInfo, notes: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-blue-800 mb-2">
                        <strong>طريقة الدفع:</strong> الدفع عند الاستلام
                      </p>
                      <p className="text-sm text-blue-700">
                        سيتم التواصل معك لتأكيد الطلب وتحديد موعد التسليم
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-green-800 hover:bg-green-900 text-white py-3 rounded-lg transition-colors"
                    >
                      تأكيد الطلب
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-green-800 text-white py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Alzomor</h3>
          <p className="text-green-100">
            متجرك الموثوق للحصول على أجود أنواع البن والعسل اليمني الأصيل
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">روابط سريعة</h4>
          <ul className="space-y-2 text-green-100">
            <li><a href="#home">الرئيسية</a></li>
            <li><a href="#products">المنتجات</a></li>
            <li><a href="#about">من نحن</a></li>
            <li><a href="#contact">اتصل بنا</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">تواصل معنا</h4>
          <div className="space-y-2 text-green-100">
            <p>📞 784464026</p>
            <p>📧 abasm5820@gmail.com</p>
            <p>📍 اليمن</p>
          </div>
        </div>
      </div>
      <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-100">
        <p>&copy; 2024 Alzomor. جميع الحقوق محفوظة.</p>
      </div>
    </div>
  </footer>
);

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen">
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <main className="pt-16">
        <Hero />
        <Products onAddToCart={addToCart} />
        <About />
        <Contact />
      </main>
      <Footer />
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />
    </div>
  );
}

export default App;

