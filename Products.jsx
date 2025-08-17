import React, { useState } from 'react';
import { Button } from './ui/button';
import ProductCard from './ProductCard';
import { Coffee, Honey } from 'lucide-react';

import coffeeImage1 from '../assets/6oiPQKBciim4.jpeg';
import honeyImage1 from '../assets/7unkNkNdRdFo.jpg';
import coffeeImage2 from '../assets/vQqNMMNls7v0.jpg';
import honeyImage2 from '../assets/lyaAtE7dvpIg.jpg';
import coffeeImage3 from '../assets/hrrOAI0glNEn.jpg';
import honeyImage3 from '../assets/C6VwJeLViz3B.jpg';

// بيانات المنتجات التجريبية
const productsData = [
  {
    id: 1,
    name: 'بن يمني خولاني فاخر',
    description: 'بن يمني أصيل من منطقة خولان، محمص طازج بدرجة متوسطة',
    price: 120,
    originalPrice: 150,
    image: coffeeImage1,
    category: 'coffee',
    rating: 5,
    reviews: 24
  },
  {
    id: 2,
    name: 'عسل سدر يمني دوعني',
    description: 'عسل سدر طبيعي 100% من منطقة دوعن، غني بالفوائد الصحية',
    price: 200,
    originalPrice: 250,
    image: honeyImage1,
    category: 'honey',
    rating: 5,
    reviews: 18
  },
  {
    id: 3,
    name: 'بن يمني حراز',
    description: 'بن من منطقة حراز المشهورة، نكهة مميزة وعطر فواح',
    price: 100,
    image: coffeeImage2,
    category: 'coffee',
    rating: 4,
    reviews: 32
  },
  {
    id: 4,
    name: 'عسل سمر يمني',
    description: 'عسل سمر طبيعي من الجبال اليمنية، طعم مميز وفوائد عظيمة',
    price: 180,
    image: honeyImage2,
    category: 'honey',
    rating: 5,
    reviews: 15
  },
  {
    id: 5,
    name: 'بن يمني مطحون',
    description: 'بن يمني مطحون جاهز للتحضير، محفوظ في عبوات محكمة الإغلاق',
    price: 80,
    image: coffeeImage3,
    category: 'coffee',
    rating: 4,
    reviews: 28
  },
  {
    id: 6,
    name: 'عسل مجرى يمني',
    description: 'عسل مجرى طبيعي من النحل البري اليمني، جودة عالية',
    price: 160,
    image: honeyImage3,
    category: 'honey',
    rating: 4,
    reviews: 12
  }
];

const Products = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all' 
    ? productsData 
    : productsData.filter(product => product.category === selectedCategory);

  return (
    <section id="products" className="section-padding bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            منتجاتنا المميزة
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            اختر من مجموعة متنوعة من أجود أنواع البن والعسل اليمني الأصيل
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-8">
          <div className="flex flex-wrap gap-2 bg-card rounded-lg p-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'ghost'}
              onClick={() => setSelectedCategory('all')}
              className="px-6"
            >
              جميع المنتجات
            </Button>
            <Button
              variant={selectedCategory === 'coffee' ? 'default' : 'ghost'}
              onClick={() => setSelectedCategory('coffee')}
              className="px-6"
            >
              <Coffee className="h-4 w-4 mr-2" />
              البن
            </Button>
            <Button
              variant={selectedCategory === 'honey' ? 'default' : 'ghost'}
              onClick={() => setSelectedCategory('honey')}
              className="px-6"
            >
              <Honey className="h-4 w-4 mr-2" />
              العسل
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8">
            عرض المزيد من المنتجات
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Products;

