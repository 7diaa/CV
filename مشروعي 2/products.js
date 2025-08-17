export const products = [
  {
    id: 1,
    name: 'بن يمني فاخر - حراز',
    nameEn: 'Premium Yemeni Coffee - Haraz',
    price: 120,
    originalPrice: 150,
    category: 'coffee',
    image: '/src/coffee-product-1.png',
    images: [
      '/src/coffee-product-1.png',
      '/src/yemeni-coffee-beans.jpeg'
    ],
    description: 'بن يمني أصيل من منطقة حراز، يتميز بطعمه الغني ونكهته المميزة. محمص بعناية فائقة للحصول على أفضل طعم.',
    descriptionEn: 'Authentic Yemeni coffee from Haraz region, characterized by its rich taste and distinctive flavor. Carefully roasted to achieve the best taste.',
    origin: 'حراز، اليمن',
    weight: '500 جرام',
    rating: 4.8,
    reviews: 45,
    inStock: true,
    features: [
      'محمص طازج',
      'أصل يمني 100%',
      'نكهة غنية ومميزة',
      'معبأ بعناية فائقة'
    ]
  },
  {
    id: 2,
    name: 'عسل سدر يمني طبيعي',
    nameEn: 'Natural Yemeni Sidr Honey',
    price: 200,
    originalPrice: 250,
    category: 'honey',
    image: '/src/honey-product-1.png',
    images: [
      '/src/honey-product-1.png',
      '/src/yemeni-honey-jar.jpg'
    ],
    description: 'عسل سدر يمني طبيعي 100%، مستخرج من أشجار السدر البرية في الجبال اليمنية. غني بالفيتامينات والمعادن.',
    descriptionEn: '100% natural Yemeni Sidr honey, extracted from wild Sidr trees in Yemeni mountains. Rich in vitamins and minerals.',
    origin: 'الجبال اليمنية',
    weight: '500 جرام',
    rating: 4.9,
    reviews: 67,
    inStock: true,
    features: [
      'طبيعي 100%',
      'من أشجار السدر البرية',
      'غني بالفيتامينات',
      'جودة عالية مضمونة'
    ]
  },
  {
    id: 3,
    name: 'بن يمني مطحون - مخا',
    nameEn: 'Ground Yemeni Coffee - Mocha',
    price: 95,
    originalPrice: 120,
    category: 'coffee',
    image: '/src/coffee-product-1.png',
    images: [
      '/src/coffee-product-1.png',
      '/src/yemeni-coffee-beans.jpeg'
    ],
    description: 'بن يمني مطحون من منطقة المخا الشهيرة، جاهز للتحضير المباشر. نكهة أصيلة وعبق تراثي.',
    descriptionEn: 'Ground Yemeni coffee from the famous Mocha region, ready for direct brewing. Authentic flavor and traditional aroma.',
    origin: 'المخا، اليمن',
    weight: '250 جرام',
    rating: 4.7,
    reviews: 32,
    inStock: true,
    features: [
      'مطحون جاهز للاستخدام',
      'من منطقة المخا الأصلية',
      'نكهة تراثية أصيلة',
      'طحن متوسط مثالي'
    ]
  },
  {
    id: 4,
    name: 'عسل زهور البرية',
    nameEn: 'Wild Flowers Honey',
    price: 85,
    originalPrice: 110,
    category: 'honey',
    image: '/src/honey-product-1.png',
    images: [
      '/src/honey-product-1.png',
      '/src/yemeni-honey-jar.jpg'
    ],
    description: 'عسل طبيعي من رحيق الزهور البرية اليمنية، طعم لذيذ وفوائد صحية متعددة.',
    descriptionEn: 'Natural honey from Yemeni wild flower nectar, delicious taste and multiple health benefits.',
    origin: 'المرتفعات اليمنية',
    weight: '350 جرام',
    rating: 4.6,
    reviews: 28,
    inStock: true,
    features: [
      'من الزهور البرية',
      'طعم لذيذ ومميز',
      'فوائد صحية متعددة',
      'خالي من المواد الحافظة'
    ]
  },
  {
    id: 5,
    name: 'بن يمني حبوب كاملة - صنعاني',
    nameEn: 'Whole Bean Yemeni Coffee - Sanaani',
    price: 140,
    originalPrice: 170,
    category: 'coffee',
    image: '/src/coffee-product-1.png',
    images: [
      '/src/coffee-product-1.png',
      '/src/yemeni-coffee-beans.jpeg'
    ],
    description: 'حبوب بن يمني كاملة من المرتفعات الصنعانية، للذواقة الذين يفضلون الطحن الطازج.',
    descriptionEn: 'Whole Yemeni coffee beans from Sanaani highlands, for connoisseurs who prefer fresh grinding.',
    origin: 'صنعاء، اليمن',
    weight: '1 كيلو',
    rating: 4.9,
    reviews: 56,
    inStock: true,
    features: [
      'حبوب كاملة طازجة',
      'من المرتفعات الصنعانية',
      'للطحن الطازج',
      'جودة استثنائية'
    ]
  },
  {
    id: 6,
    name: 'عسل جبلي يمني فاخر',
    nameEn: 'Premium Yemeni Mountain Honey',
    price: 300,
    originalPrice: 350,
    category: 'honey',
    image: '/src/honey-product-1.png',
    images: [
      '/src/honey-product-1.png',
      '/src/yemeni-honey-jar.jpg'
    ],
    description: 'عسل جبلي يمني فاخر من أعالي الجبال، نادر ومميز بخصائصه العلاجية الفريدة.',
    descriptionEn: 'Premium Yemeni mountain honey from high mountains, rare and distinguished by its unique therapeutic properties.',
    origin: 'أعالي الجبال اليمنية',
    weight: '750 جرام',
    rating: 5.0,
    reviews: 23,
    inStock: true,
    features: [
      'من أعالي الجبال',
      'خصائص علاجية فريدة',
      'نادر ومميز',
      'جودة استثنائية'
    ]
  }
]

export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id))
}

export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category)
}

export const getFeaturedProducts = () => {
  return products.filter(product => product.rating >= 4.8)
}

