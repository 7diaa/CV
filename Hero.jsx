import React from 'react';
import { Button } from './ui/button';
import { ArrowDown } from 'lucide-react';
import coffeeImage from '../assets/6oiPQKBciim4.jpeg';
import honeyImage from '../assets/7unkNkNdRdFo.jpg';

const Hero = () => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-0 top-0 w-1/2 h-full">
          <img 
            src={coffeeImage} 
            alt="Yemeni Coffee" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute right-0 top-0 w-1/2 h-full">
          <img 
            src={honeyImage} 
            alt="Yemeni Honey" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 logo-text">
            Alzomor
          </h1>
          <h2 className="text-2xl md:text-4xl text-white mb-4 arabic-text">
            الزمر - البن والعسل اليمني الأصيل
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            اكتشف نكهات اليمن الأصيلة مع أجود أنواع البن والعسل اليمني المنتقى بعناية من أفضل المناطق اليمنية
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="btn-primary px-8 py-3 text-lg"
              onClick={scrollToProducts}
            >
              تسوق الآن
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-3 text-lg bg-white/10 border-white text-white hover:bg-white hover:text-primary"
            >
              تعرف علينا
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-white">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">بن يمني أصيل</h3>
              <p className="text-white/80">من أجود مناطق زراعة البن في اليمن</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">عسل طبيعي 100%</h3>
              <p className="text-white/80">عسل سدر وسمر يمني خالص</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">توصيل سريع</h3>
              <p className="text-white/80">نوصل لك المنتجات بأفضل حالة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-white" />
      </div>
    </section>
  );
};

export default Hero;

