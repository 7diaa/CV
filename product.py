from src.models.user import db
from datetime import datetime

class Product(db.Model):
    __tablename__ = 'products'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    price = db.Column(db.Float, nullable=False)
    original_price = db.Column(db.Float, nullable=True)
    category = db.Column(db.String(50), nullable=False)  # 'coffee' or 'honey'
    rating = db.Column(db.Integer, default=5)
    reviews = db.Column(db.Integer, default=0)
    image_url = db.Column(db.String(500), nullable=True)
    in_stock = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'price': self.price,
            'original_price': self.original_price,
            'category': self.category,
            'rating': self.rating,
            'reviews': self.reviews,
            'image_url': self.image_url,
            'in_stock': self.in_stock,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
    
    @staticmethod
    def create_sample_data():
        """Create sample products for the store"""
        sample_products = [
            {
                'name': 'بن يمني خولاني فاخر',
                'description': 'بن يمني أصيل من منطقة خولان، محمص طازج بدرجة متوسطة',
                'price': 120.0,
                'original_price': 150.0,
                'category': 'coffee',
                'rating': 5,
                'reviews': 24
            },
            {
                'name': 'عسل سدر يمني دوعني',
                'description': 'عسل سدر طبيعي 100% من منطقة دوعن، غني بالفوائد الصحية',
                'price': 200.0,
                'original_price': 250.0,
                'category': 'honey',
                'rating': 5,
                'reviews': 18
            },
            {
                'name': 'بن يمني حراز',
                'description': 'بن من منطقة حراز المشهورة، نكهة مميزة وعطر فواح',
                'price': 100.0,
                'category': 'coffee',
                'rating': 4,
                'reviews': 32
            },
            {
                'name': 'عسل سمر يمني',
                'description': 'عسل سمر طبيعي من الجبال اليمنية، طعم مميز وفوائد عظيمة',
                'price': 180.0,
                'category': 'honey',
                'rating': 5,
                'reviews': 15
            },
            {
                'name': 'بن يمني مطحون',
                'description': 'بن يمني مطحون جاهز للتحضير، محفوظ في عبوات محكمة الإغلاق',
                'price': 80.0,
                'category': 'coffee',
                'rating': 4,
                'reviews': 28
            },
            {
                'name': 'عسل مجرى يمني',
                'description': 'عسل مجرى طبيعي من النحل البري اليمني، جودة عالية',
                'price': 160.0,
                'category': 'honey',
                'rating': 4,
                'reviews': 12
            }
        ]
        
        for product_data in sample_products:
            existing_product = Product.query.filter_by(name=product_data['name']).first()
            if not existing_product:
                product = Product(**product_data)
                db.session.add(product)
        
        db.session.commit()

