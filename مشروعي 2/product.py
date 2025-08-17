from src.models.user import db

class Product(db.Model):
    __tablename__ = 'products'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    name_en = db.Column(db.String(200), nullable=False)
    price = db.Column(db.Float, nullable=False)
    original_price = db.Column(db.Float, nullable=True)
    category = db.Column(db.String(50), nullable=False)
    image = db.Column(db.String(500), nullable=False)
    images = db.Column(db.Text, nullable=True)  # JSON string of image URLs
    description = db.Column(db.Text, nullable=False)
    description_en = db.Column(db.Text, nullable=False)
    origin = db.Column(db.String(100), nullable=False)
    weight = db.Column(db.String(50), nullable=False)
    rating = db.Column(db.Float, default=0.0)
    reviews = db.Column(db.Integer, default=0)
    in_stock = db.Column(db.Boolean, default=True)
    features = db.Column(db.Text, nullable=True)  # JSON string of features
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    updated_at = db.Column(db.DateTime, default=db.func.current_timestamp(), onupdate=db.func.current_timestamp())

    def to_dict(self):
        import json
        return {
            'id': self.id,
            'name': self.name,
            'nameEn': self.name_en,
            'price': self.price,
            'originalPrice': self.original_price,
            'category': self.category,
            'image': self.image,
            'images': json.loads(self.images) if self.images else [self.image],
            'description': self.description,
            'descriptionEn': self.description_en,
            'origin': self.origin,
            'weight': self.weight,
            'rating': self.rating,
            'reviews': self.reviews,
            'inStock': self.in_stock,
            'features': json.loads(self.features) if self.features else []
        }

class Order(db.Model):
    __tablename__ = 'orders'
    
    id = db.Column(db.Integer, primary_key=True)
    customer_name = db.Column(db.String(200), nullable=False)
    customer_email = db.Column(db.String(200), nullable=False)
    customer_phone = db.Column(db.String(20), nullable=False)
    shipping_address = db.Column(db.Text, nullable=False)
    city = db.Column(db.String(100), nullable=False)
    postal_code = db.Column(db.String(20), nullable=True)
    payment_method = db.Column(db.String(50), nullable=False)
    subtotal = db.Column(db.Float, nullable=False)
    shipping_cost = db.Column(db.Float, nullable=False)
    total = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(50), default='pending')
    order_items = db.Column(db.Text, nullable=False)  # JSON string of order items
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    updated_at = db.Column(db.DateTime, default=db.func.current_timestamp(), onupdate=db.func.current_timestamp())

    def to_dict(self):
        import json
        return {
            'id': self.id,
            'customerName': self.customer_name,
            'customerEmail': self.customer_email,
            'customerPhone': self.customer_phone,
            'shippingAddress': self.shipping_address,
            'city': self.city,
            'postalCode': self.postal_code,
            'paymentMethod': self.payment_method,
            'subtotal': self.subtotal,
            'shippingCost': self.shipping_cost,
            'total': self.total,
            'status': self.status,
            'orderItems': json.loads(self.order_items) if self.order_items else [],
            'createdAt': self.created_at.isoformat() if self.created_at else None
        }

