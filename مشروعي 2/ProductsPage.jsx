import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Star, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { products } from '../data/products'
import { useCart } from '../contexts/CartContext'

const ProductsPage = () => {
  const [searchParams] = useSearchParams()
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [sortBy, setSortBy] = useState('name')
  const [filterCategory, setFilterCategory] = useState('all')
  const { addToCart } = useCart()

  useEffect(() => {
    let filtered = [...products]
    
    // Filter by category from URL params
    const categoryParam = searchParams.get('category')
    if (categoryParam) {
      setFilterCategory(categoryParam)
      filtered = filtered.filter(product => product.category === categoryParam)
    } else if (filterCategory !== 'all') {
      filtered = filtered.filter(product => product.category === filterCategory)
    }
    
    // Filter by search query
    const searchQuery = searchParams.get('search')
    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'name':
        default:
          return a.name.localeCompare(b.name, 'ar')
      }
    })
    
    setFilteredProducts(filtered)
  }, [searchParams, sortBy, filterCategory])

  const handleAddToCart = (product) => {
    addToCart(product, 1)
  }

  const handleCategoryFilter = (category) => {
    setFilterCategory(category)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">جميع المنتجات</h1>
          <p className="text-gray-600">
            اكتشف مجموعتنا المتنوعة من البن والعسل اليمني الأصيل
          </p>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-white rounded-lg shadow-sm">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <span className="font-medium">تصفية:</span>
          </div>
          
          {/* Category Filter */}
          <div className="flex gap-2">
            <Button
              variant={filterCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleCategoryFilter('all')}
            >
              الكل
            </Button>
            <Button
              variant={filterCategory === 'coffee' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleCategoryFilter('coffee')}
            >
              البن اليمني
            </Button>
            <Button
              variant={filterCategory === 'honey' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleCategoryFilter('honey')}
            >
              العسل اليمني
            </Button>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 md:mr-auto">
            <span className="font-medium">ترتيب حسب:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">الاسم</SelectItem>
                <SelectItem value="price-low">السعر: من الأقل للأعلى</SelectItem>
                <SelectItem value="price-high">السعر: من الأعلى للأقل</SelectItem>
                <SelectItem value="rating">التقييم</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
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
                    {!product.inStock && (
                      <Badge className="absolute top-2 left-2 bg-gray-500">
                        غير متوفر
                      </Badge>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-bold mb-2 line-clamp-2">{product.name}</h3>
                  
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
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                  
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
                      disabled={!product.inStock}
                    >
                      {product.inStock ? 'أضف للسلة' : 'غير متوفر'}
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to={`/product/${product.id}`}>عرض</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">لم يتم العثور على منتجات مطابقة للبحث</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductsPage

