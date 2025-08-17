from flask import Blueprint, jsonify, request
from src.models.product import db, Product
import json

products_bp = Blueprint('products', __name__)

@products_bp.route('/products', methods=['GET'])
def get_products():
    """Get all products with optional filtering"""
    try:
        category = request.args.get('category')
        search = request.args.get('search')
        sort_by = request.args.get('sort', 'name')
        
        query = Product.query
        
        # Filter by category
        if category and category != 'all':
            query = query.filter(Product.category == category)
        
        # Filter by search term
        if search:
            search_term = f"%{search}%"
            query = query.filter(
                db.or_(
                    Product.name.like(search_term),
                    Product.name_en.like(search_term),
                    Product.description.like(search_term)
                )
            )
        
        # Sort products
        if sort_by == 'price-low':
            query = query.order_by(Product.price.asc())
        elif sort_by == 'price-high':
            query = query.order_by(Product.price.desc())
        elif sort_by == 'rating':
            query = query.order_by(Product.rating.desc())
        else:  # default to name
            query = query.order_by(Product.name.asc())
        
        products = query.all()
        return jsonify([product.to_dict() for product in products])
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Get a single product by ID"""
    try:
        product = Product.query.get_or_404(product_id)
        return jsonify(product.to_dict())
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/featured', methods=['GET'])
def get_featured_products():
    """Get featured products (high rating)"""
    try:
        products = Product.query.filter(Product.rating >= 4.8).all()
        return jsonify([product.to_dict() for product in products])
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/category/<category>', methods=['GET'])
def get_products_by_category(category):
    """Get products by category"""
    try:
        products = Product.query.filter(Product.category == category).all()
        return jsonify([product.to_dict() for product in products])
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products', methods=['POST'])
def create_product():
    """Create a new product (admin only)"""
    try:
        data = request.get_json()
        
        product = Product(
            name=data['name'],
            name_en=data['nameEn'],
            price=data['price'],
            original_price=data.get('originalPrice'),
            category=data['category'],
            image=data['image'],
            images=json.dumps(data.get('images', [])),
            description=data['description'],
            description_en=data['descriptionEn'],
            origin=data['origin'],
            weight=data['weight'],
            rating=data.get('rating', 0.0),
            reviews=data.get('reviews', 0),
            in_stock=data.get('inStock', True),
            features=json.dumps(data.get('features', []))
        )
        
        db.session.add(product)
        db.session.commit()
        
        return jsonify(product.to_dict()), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    """Update a product (admin only)"""
    try:
        product = Product.query.get_or_404(product_id)
        data = request.get_json()
        
        # Update fields
        for field in ['name', 'name_en', 'price', 'original_price', 'category', 
                     'image', 'description', 'description_en', 'origin', 'weight', 
                     'rating', 'reviews', 'in_stock']:
            if field in data:
                if field == 'name_en':
                    setattr(product, 'name_en', data[field])
                elif field == 'original_price':
                    setattr(product, 'original_price', data[field])
                elif field == 'description_en':
                    setattr(product, 'description_en', data[field])
                elif field == 'in_stock':
                    setattr(product, 'in_stock', data[field])
                else:
                    setattr(product, field, data[field])
        
        if 'images' in data:
            product.images = json.dumps(data['images'])
        if 'features' in data:
            product.features = json.dumps(data['features'])
        
        db.session.commit()
        return jsonify(product.to_dict())
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@products_bp.route('/products/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    """Delete a product (admin only)"""
    try:
        product = Product.query.get_or_404(product_id)
        db.session.delete(product)
        db.session.commit()
        return jsonify({'message': 'Product deleted successfully'})
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

