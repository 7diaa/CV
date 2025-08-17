import { Link } from 'react-router-dom'
import { Star, Truck, Shield, Headphones, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getFeaturedProducts } from '../data/products'
import { useCart } from '../contexts/CartContext'

const HomePage = () => {
  const featuredProducts = getFeaturedProducts()
  const { addToCart } = useCart()

  const handleAddToCart = (product) => {
    addToCart(product, 1)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-50 to-orange-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-right">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                أجود أنواع البن والعسل اليمني
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                نقدم لكم أفضل أنواع البن والعسل اليمني الأصيل مع توصيل مجاني داخل المملكة العربية السعودية
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
                  <Link to="/products">تسوق الآن</Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Link to="/about">تعرف علينا</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/src/assets/hero-coffee-honey.png" 
                alt="البن والعسل اليمني" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">تصفح منتجاتنا</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Link to="/products?category=coffee">
              <Card className="group hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-8 text-center">
                  <img 
                    src="/src/assets/coffee-product-1.png" 
                    alt="البن اليمني" 
                    className="w-32 h-32 mx-auto mb-6 group-hover:scale-105 transition-transform"
                  />
                  <h3 className="text-2xl font-bold mb-4">البن اليمني</h3>
                  <p className="text-gray-600 mb-6">
                    أجود أنواع البن اليمني من مختلف المناطق، محمص بعناية فائقة
                  </p>
                  <Button className="bg-amber-600 hover:bg-amber-700">
                    تصفح البن
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link to="/products?category=honey">
              <Card className="group hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-8 text-center">
                  <img 
                    src="/src/assets/honey-product-1.png" 
                    alt="العسل اليمني" 
                    className="w-32 h-32 mx-auto mb-6 group-hover:scale-105 transition-transform"
                  />
                  <h3 className="text-2xl font-bold mb-4">العسل اليمني</h3>
                  <p className="text-gray-600 mb-6">
                    عسل طبيعي 100% من الجبال اليمنية، غني بالفيتامينات والمعادن
                  </p>
                  <Button className="bg-amber-600 hover:bg-amber-700">
                    تصفح العسل
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">الأكثر مبيعاً</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-48 object-cover rounded-lg group-hover:scale-105 transition-transform"
                    />
                    {product.originalPrice > product.price && (
                      <Badge className="absolute top-2 right-2 bg-red-500">
                        خصم {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                      </Badge>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                  
                  <div className="flex items-center mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 mr-2">({product.reviews})</span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-amber-600">{product.price} ريال</span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-gray-500 line-through">{product.originalPrice} ريال</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 bg-amber-600 hover:bg-amber-700"
                      onClick={() => handleAddToCart(product)}
                    >
                      أضف للسلة
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to={`/product/${product.id}`}>عرض</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link to="/products">عرض جميع المنتجات</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">عرض خاص لفترة محدودة</h2>
          <p className="text-xl mb-8">خصم 20% على جميع منتجات العسل اليمني</p>
          <Button size="lg" variant="secondary">
            <Link to="/products?category=honey">اطلب الآن</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">لماذا تختار الزمر؟</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">توصيل مجاني</h3>
              <p className="text-gray-600">توصيل مجاني لجميع أنحاء المملكة العربية السعودية</p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">ضمان الجودة</h3>
              <p className="text-gray-600">منتجات أصلية 100% مع ضمان الجودة والأصالة</p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">دعم 24/7</h3>
              <p className="text-gray-600">فريق دعم متاح على مدار الساعة لخدمتكم</p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">إرجاع مجاني</h3>
              <p className="text-gray-600">إمكانية الإرجاع المجاني خلال 30 يوم</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

