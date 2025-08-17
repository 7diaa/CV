import os
import sys
# DON'T CHANGE THIS !!!
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask, send_from_directory
from flask_cors import CORS
from src.models.user import db
from src.models.product import Product, Order
from src.routes.user import user_bp
from src.routes.products import products_bp
from src.routes.orders import orders_bp
from src.routes.admin import admin_bp

app = Flask(__name__, static_folder=os.path.join(os.path.dirname(__file__), 'static'))
app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'

# Enable CORS for all routes
CORS(app, origins="*")

# Register blueprints
app.register_blueprint(user_bp, url_prefix='/api')
app.register_blueprint(products_bp, url_prefix='/api')
app.register_blueprint(orders_bp, url_prefix='/api')
app.register_blueprint(admin_bp, url_prefix='/api')

# Database configuration
app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

# Initialize database and seed data
with app.app_context():
    db.create_all()
    
    # Seed initial products if database is empty
    if Product.query.count() == 0:
        import json
        
        initial_products = [
            {
                'name': 'بن يمني فاخر - حراز',
                'name_en': 'Premium Yemeni Coffee - Haraz',
                'price': 120,
                'original_price': 150,
                'category': 'coffee',
                'image': '/src/assets/coffee-product-1.png',
                'images': ['/src/assets/coffee-product-1.png', '/src/assets/yemeni-coffee-beans.jpeg'],
                'description': 'بن يمني أصيل من منطقة حراز، يتميز بطعمه الغني ونكهته المميزة. محمص بعناية فائقة للحصول على أفضل طعم.',
                'description_en': 'Authentic Yemeni coffee from Haraz region, characterized by its rich taste and distinctive flavor. Carefully roasted to achieve the best taste.',
                'origin': 'حراز، اليمن',
                'weight': '500 جرام',
                'rating': 4.8,
                'reviews': 45,
                'in_stock': True,
                'features': ['محمص طازج', 'أصل يمني 100%', 'نكهة غنية ومميزة', 'معبأ بعناية فائقة']
            },
            {
                'name': 'عسل سدر يمني طبيعي',
                'name_en': 'Natural Yemeni Sidr Honey',
                'price': 200,
                'original_price': 250,
                'category': 'honey',
                'image': '/src/assets/honey-product-1.png',
                'images': ['/src/assets/honey-product-1.png', '/src/assets/yemeni-honey-jar.jpg'],
                'description': 'عسل سدر يمني طبيعي 100%، مستخرج من أشجار السدر البرية في الجبال اليمنية. غني بالفيتامينات والمعادن.',
                'description_en': '100% natural Yemeni Sidr honey, extracted from wild Sidr trees in Yemeni mountains. Rich in vitamins and minerals.',
                'origin': 'الجبال اليمنية',
                'weight': '500 جرام',
                'rating': 4.9,
                'reviews': 67,
                'in_stock': True,
                'features': ['طبيعي 100%', 'من أشجار السدر البرية', 'غني بالفيتامينات', 'جودة عالية مضمونة']
            },
            {
                'name': 'بن يمني مطحون - مخا',
                'name_en': 'Ground Yemeni Coffee - Mocha',
                'price': 95,
                'original_price': 120,
                'category': 'coffee',
                'image': '/src/assets/coffee-product-1.png',
                'images': ['/src/assets/coffee-product-1.png', '/src/assets/yemeni-coffee-beans.jpeg'],
                'description': 'بن يمني مطحون من منطقة المخا الشهيرة، جاهز للتحضير المباشر. نكهة أصيلة وعبق تراثي.',
                'description_en': 'Ground Yemeni coffee from the famous Mocha region, ready for direct brewing. Authentic flavor and traditional aroma.',
                'origin': 'المخا، اليمن',
                'weight': '250 جرام',
                'rating': 4.7,
                'reviews': 32,
                'in_stock': True,
                'features': ['مطحون جاهز للاستخدام', 'من منطقة المخا الأصلية', 'نكهة تراثية أصيلة', 'طحن متوسط مثالي']
            },
            {
                'name': 'عسل زهور البرية',
                'name_en': 'Wild Flowers Honey',
                'price': 85,
                'original_price': 110,
                'category': 'honey',
                'image': '/src/assets/honey-product-1.png',
                'images': ['/src/assets/honey-product-1.png', '/src/assets/yemeni-honey-jar.jpg'],
                'description': 'عسل طبيعي من رحيق الزهور البرية اليمنية، طعم لذيذ وفوائد صحية متعددة.',
                'description_en': 'Natural honey from Yemeni wild flower nectar, delicious taste and multiple health benefits.',
                'origin': 'المرتفعات اليمنية',
                'weight': '350 جرام',
                'rating': 4.6,
                'reviews': 28,
                'in_stock': True,
                'features': ['من الزهور البرية', 'طعم لذيذ ومميز', 'فوائد صحية متعددة', 'خالي من المواد الحافظة']
            },
            {
                'name': 'بن يمني حبوب كاملة - صنعاني',
                'name_en': 'Whole Bean Yemeni Coffee - Sanaani',
                'price': 140,
                'original_price': 170,
                'category': 'coffee',
                'image': '/src/assets/coffee-product-1.png',
                'images': ['/src/assets/coffee-product-1.png', '/src/assets/yemeni-coffee-beans.jpeg'],
                'description': 'حبوب بن يمني كاملة من المرتفعات الصنعانية، للذواقة الذين يفضلون الطحن الطازج.',
                'description_en': 'Whole Yemeni coffee beans from Sanaani highlands, for connoisseurs who prefer fresh grinding.',
                'origin': 'صنعاء، اليمن',
                'weight': '1 كيلو',
                'rating': 4.9,
                'reviews': 56,
                'in_stock': True,
                'features': ['حبوب كاملة طازجة', 'من المرتفعات الصنعانية', 'للطحن الطازج', 'جودة استثنائية']
            },
            {
                'name': 'عسل جبلي يمني فاخر',
                'name_en': 'Premium Yemeni Mountain Honey',
                'price': 300,
                'original_price': 350,
                'category': 'honey',
                'image': '/src/assets/honey-product-1.png',
                'images': ['/src/assets/honey-product-1.png', '/src/assets/yemeni-honey-jar.jpg'],
                'description': 'عسل جبلي يمني فاخر من أعالي الجبال، نادر ومميز بخصائصه العلاجية الفريدة.',
                'description_en': 'Premium Yemeni mountain honey from high mountains, rare and distinguished by its unique therapeutic properties.',
                'origin': 'أعالي الجبال اليمنية',
                'weight': '750 جرام',
                'rating': 5.0,
                'reviews': 23,
                'in_stock': True,
                'features': ['من أعالي الجبال', 'خصائص علاجية فريدة', 'نادر ومميز', 'جودة استثنائية']
            }
        ]
        
        for product_data in initial_products:
            product = Product(
                name=product_data['name'],
                name_en=product_data['name_en'],
                price=product_data['price'],
                original_price=product_data['original_price'],
                category=product_data['category'],
                image=product_data['image'],
                images=json.dumps(product_data['images']),
                description=product_data['description'],
                description_en=product_data['description_en'],
                origin=product_data['origin'],
                weight=product_data['weight'],
                rating=product_data['rating'],
                reviews=product_data['reviews'],
                in_stock=product_data['in_stock'],
                features=json.dumps(product_data['features'])
            )
            db.session.add(product)
        
        db.session.commit()
        print("Database seeded with initial products!")

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    static_folder_path = app.static_folder
    if static_folder_path is None:
        return "Static folder not configured", 404

    if path != "" and os.path.exists(os.path.join(static_folder_path, path)):
        return send_from_directory(static_folder_path, path)
    else:
        index_path = os.path.join(static_folder_path, 'index.html')
        if os.path.exists(index_path):
            return send_from_directory(static_folder_path, 'index.html')
        else:
            return "index.html not found", 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)

