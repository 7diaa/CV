import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ShoppingCart, User, Menu, X, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCart } from '../contexts/CartContext'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { cart, getTotalItems, getTotalPrice, removeFromCart, updateQuantity } = useCart()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
    }
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-2 text-sm text-gray-600 border-b">
          <div className="flex items-center gap-4">
            <span>توصيل مجاني داخل المملكة</span>
            <span>|</span>
            <span>دعم 24/7</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">العربية</Button>
            <span>|</span>
            <Button variant="ghost" size="sm">English</Button>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src="/src/al-zumar-logo.png" 
              alt="الزمر" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 space-x-reverse">
            <Link to="/" className="text-gray-700 hover:text-amber-600 transition-colors">
              الرئيسية
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-amber-600 transition-colors">
              المنتجات
            </Link>
            <Link to="/products?category=coffee" className="text-gray-700 hover:text-amber-600 transition-colors">
              البن اليمني
            </Link>
            <Link to="/products?category=honey" className="text-gray-700 hover:text-amber-600 transition-colors">
              العسل اليمني
            </Link>
            <Link to="/offers" className="text-gray-700 hover:text-amber-600 transition-colors">
              العروض
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-amber-600 transition-colors">
              من نحن
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-amber-600 transition-colors">
              اتصل بنا
            </Link>
          </nav>

          {/* Search and Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="ابحث عن المنتجات..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pr-10"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              </div>
            </form>

            {/* User Account */}
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>

            {/* Shopping Cart */}
            <div className="relative">
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={() => setIsCartOpen(!isCartOpen)}
              >
                <ShoppingCart className="h-5 w-5" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </Button>

              {/* Cart Dropdown */}
              {isCartOpen && (
                <div className="absolute left-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-4">سلة التسوق</h3>
                    
                    {cart.length === 0 ? (
                      <p className="text-gray-500 text-center py-4">السلة فارغة</p>
                    ) : (
                      <>
                        <div className="space-y-3 max-h-64 overflow-y-auto">
                          {cart.map((item) => (
                            <div key={item.id} className="flex items-center gap-3 p-2 border-b">
                              <img 
                                src={item.image} 
                                alt={item.name}
                                className="w-12 h-12 object-cover rounded"
                              />
                              <div className="flex-1">
                                <h4 className="text-sm font-medium">{item.name}</h4>
                                <p className="text-xs text-gray-500">{item.price} ريال</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <button
                                    onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                    className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs"
                                  >
                                    -
                                  </button>
                                  <span className="text-xs">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                        
                        <div className="border-t pt-3 mt-3">
                          <div className="flex justify-between items-center mb-3">
                            <span className="font-semibold">المجموع:</span>
                            <span className="font-semibold text-amber-600">{getTotalPrice()} ريال</span>
                          </div>
                          <div className="flex gap-2">
                            <Link 
                              to="/cart" 
                              className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded text-sm text-center hover:bg-gray-200 transition-colors"
                              onClick={() => setIsCartOpen(false)}
                            >
                              عرض السلة
                            </Link>
                            <Link 
                              to="/checkout" 
                              className="flex-1 bg-amber-600 text-white px-3 py-2 rounded text-sm text-center hover:bg-amber-700 transition-colors"
                              onClick={() => setIsCartOpen(false)}
                            >
                              الدفع
                            </Link>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4">
            <div className="flex flex-col space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="flex items-center">
                <div className="relative w-full">
                  <Input
                    type="text"
                    placeholder="ابحث عن المنتجات..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pr-10"
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                </div>
              </form>

              {/* Mobile Navigation */}
              <nav className="flex flex-col space-y-2">
                <Link 
                  to="/" 
                  className="text-gray-700 hover:text-amber-600 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  الرئيسية
                </Link>
                <Link 
                  to="/products" 
                  className="text-gray-700 hover:text-amber-600 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  المنتجات
                </Link>
                <Link 
                  to="/products?category=coffee" 
                  className="text-gray-700 hover:text-amber-600 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  البن اليمني
                </Link>
                <Link 
                  to="/products?category=honey" 
                  className="text-gray-700 hover:text-amber-600 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  العسل اليمني
                </Link>
                <Link 
                  to="/offers" 
                  className="text-gray-700 hover:text-amber-600 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  العروض
                </Link>
                <Link 
                  to="/about" 
                  className="text-gray-700 hover:text-amber-600 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  من نحن
                </Link>
                <Link 
                  to="/contact" 
                  className="text-gray-700 hover:text-amber-600 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  اتصل بنا
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

