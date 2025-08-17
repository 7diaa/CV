import { Link } from 'react-router-dom'
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { useCart } from '../contexts/CartContext'

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart()

  const shippingCost = getTotalPrice() >= 200 ? 0 : 25
  const totalWithShipping = getTotalPrice() + shippingCost

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center py-16">
            <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h1 className="text-2xl font-bold mb-4">سلة التسوق فارغة</h1>
            <p className="text-gray-600 mb-8">لم تقم بإضافة أي منتجات إلى سلة التسوق بعد</p>
            <Button size="lg" asChild>
              <Link to="/products">تصفح المنتجات</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">سلة التسوق</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">المنتجات ({items.length})</h2>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    إفراغ السلة
                  </Button>
                </div>

                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id}>
                      <div className="flex gap-4">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1">
                          <h3 className="font-bold mb-1">{item.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">{item.origin}</p>
                          <p className="text-lg font-bold text-amber-600">{item.price} ريال</p>
                        </div>

                        <div className="flex flex-col items-end gap-2">
                          {/* Quantity Controls */}
                          <div className="flex items-center border rounded-lg">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="px-3 py-1 font-medium">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>

                          {/* Remove Button */}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>

                          {/* Item Total */}
                          <p className="font-bold">{(item.price * item.quantity).toFixed(0)} ريال</p>
                        </div>
                      </div>
                      <Separator className="mt-6" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Continue Shopping */}
            <div className="mt-6">
              <Button variant="outline" asChild>
                <Link to="/products">متابعة التسوق</Link>
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-6">ملخص الطلب</h2>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>المجموع الفرعي:</span>
                    <span>{getTotalPrice().toFixed(0)} ريال</span>
                  </div>

                  <div className="flex justify-between">
                    <span>الشحن:</span>
                    <span className={shippingCost === 0 ? 'text-green-600' : ''}>
                      {shippingCost === 0 ? 'مجاني' : `${shippingCost} ريال`}
                    </span>
                  </div>

                  {shippingCost > 0 && (
                    <p className="text-sm text-gray-600">
                      أضف {(200 - getTotalPrice()).toFixed(0)} ريال للحصول على شحن مجاني
                    </p>
                  )}

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>المجموع الكلي:</span>
                    <span className="text-amber-600">{totalWithShipping.toFixed(0)} ريال</span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-6">
                  <label className="block text-sm font-medium mb-2">كود الخصم</label>
                  <div className="flex gap-2">
                    <Input placeholder="أدخل كود الخصم" />
                    <Button variant="outline">تطبيق</Button>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button 
                  size="lg" 
                  className="w-full mt-6 bg-amber-600 hover:bg-amber-700"
                  asChild
                >
                  <Link to="/checkout">متابعة الدفع</Link>
                </Button>

                {/* Payment Methods */}
                <div className="mt-6">
                  <p className="text-sm text-gray-600 mb-3">طرق الدفع المقبولة:</p>
                  <div className="flex gap-2">
                    <div className="bg-gray-100 px-3 py-2 rounded text-xs font-medium">مدى</div>
                    <div className="bg-gray-100 px-3 py-2 rounded text-xs font-medium">Apple Pay</div>
                    <div className="bg-gray-100 px-3 py-2 rounded text-xs font-medium">STC Pay</div>
                  </div>
                </div>

                {/* Security Info */}
                <div className="mt-6 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    🔒 معاملاتك آمنة ومحمية بأحدث تقنيات التشفير
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage

