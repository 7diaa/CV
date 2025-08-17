import React from 'react';
import { Card, CardContent } from './ui/card';
import { Award, Heart, Truck, Shield } from 'lucide-react';
import yemenImage from '../assets/ch1sPpYSqw0x.jpg';

const About = () => {
  const features = [
    {
      icon: Award,
      title: 'جودة مضمونة',
      description: 'نختار أجود المنتجات من أفضل المناطق اليمنية'
    },
    {
      icon: Heart,
      title: 'طبيعي 100%',
      description: 'منتجات طبيعية خالية من المواد الحافظة والإضافات'
    },
    {
      icon: Truck,
      title: 'توصيل سريع',
      description: 'نوصل منتجاتنا بسرعة وأمان لجميع المناطق'
    },
    {
      icon: Shield,
      title: 'ثقة وأمان',
      description: 'نضمن لك تجربة تسوق آمنة وموثوقة'
    }
  ];

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              من نحن
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg">
                الزمر هو متجرك الموثوق للحصول على أجود أنواع البن والعسل اليمني الأصيل. 
                نحن نفخر بتقديم منتجات طبيعية 100% منتقاة بعناية من أفضل المناطق اليمنية.
              </p>
              <p>
                يتميز البن اليمني بنكهته الفريدة وعطره المميز، بينما يشتهر العسل اليمني 
                بجودته العالية وفوائده الصحية المتعددة. نحن نضمن لك الحصول على منتجات 
                أصيلة وطازجة تصل إليك في أفضل حالة.
              </p>
              <p>
                رسالتنا هي نشر ثقافة المنتجات اليمنية الأصيلة وإيصالها لكل بيت، 
                مع الحفاظ على التراث اليمني العريق في زراعة البن وإنتاج العسل.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src={yemenImage}
              alt="Yemen Coffee and Honey"
              className="rounded-lg shadow-lg w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">
            لماذا تختار الزمر؟
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

