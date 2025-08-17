import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';

const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) => {
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert('السلة فارغة! أضف منتجات أولاً.');
      return;
    }

    // Create order summary
    const orderSummary = {
      items: cartItems,
      customer: customerInfo,
      total: calculateTotal(),
      orderDate: new Date().toISOString()
    };

    console.log('Order placed:', orderSummary);
    alert('تم تأكيد طلبك بنجاح! سنتواصل معك قريباً لتأكيد التفاصيل.');
    
    // Clear cart and form
    onClearCart();
    setCustomerInfo({ name: '', phone: '', email: '', address: '', notes: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground flex items-center">
            <ShoppingBag className="h-6 w-6 mr-2" />
            سلة التسوق
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">السلة فارغة</h3>
              <p className="text-muted-foreground mb-6">أضف بعض المنتجات لتبدأ التسوق</p>
              <Button onClick={onClose} className="btn-primary">
                تصفح المنتجات
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Cart Items */}
              <div>
                <h3 className="text-lg font-semibold mb-4">المنتجات ({cartItems.length})</h3>
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <Card key={item.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">{item.price} ريال</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{item.price * item.quantity} ريال</p>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onRemoveItem(item.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              حذف
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Order Summary */}
                <Card className="mt-6">
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>المجموع الفرعي:</span>
                        <span>{calculateTotal()} ريال</span>
                      </div>
                      <div className="flex justify-between">
                        <span>التوصيل:</span>
                        <span>مجاني</span>
                      </div>
                      <div className="border-t border-border pt-2">
                        <div className="flex justify-between font-semibold text-lg">
                          <span>المجموع الكلي:</span>
                          <span className="text-primary">{calculateTotal()} ريال</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Customer Information */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>معلومات العميل</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                      <div>
                        <Input
                          type="text"
                          name="name"
                          placeholder="الاسم الكامل *"
                          value={customerInfo.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Input
                          type="tel"
                          name="phone"
                          placeholder="رقم الهاتف *"
                          value={customerInfo.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Input
                          type="email"
                          name="email"
                          placeholder="البريد الإلكتروني"
                          value={customerInfo.email}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Textarea
                          name="address"
                          placeholder="العنوان الكامل *"
                          rows={3}
                          value={customerInfo.address}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Textarea
                          name="notes"
                          placeholder="ملاحظات إضافية (اختياري)"
                          rows={2}
                          value={customerInfo.notes}
                          onChange={handleInputChange}
                        />
                      </div>
                      
                      <div className="bg-muted/30 p-4 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-2">
                          <strong>طريقة الدفع:</strong> الدفع عند الاستلام
                        </p>
                        <p className="text-sm text-muted-foreground">
                          سيتم التواصل معك لتأكيد الطلب وتحديد موعد التسليم
                        </p>
                      </div>

                      <Button type="submit" className="w-full btn-primary" size="lg">
                        تأكيد الطلب
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;

