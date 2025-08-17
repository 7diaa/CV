from flask import Blueprint, jsonify, request
from src.models.product import Product, db

products_bp = Blueprint('products', __name__)

@products_bp.route('/products', methods=['GET'])
def get_products():
    """Get all products or filter by category"""
    try:
        category = request.args.get('category')
        
        if category and category != 'all':
            products = Product.query.filter_by(category=category, in_stock=True).all()
        else:
            products = Product.query.filter_by(in_stock=True).all()
        
        return jsonify({
            'success': True,
            'products': [product.to_dict() for product in products]
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@products_bp.route('/products/<int:product_id>', methods=['GET'])
def get_product(product_id):
    """Get a specific product by ID"""
    try:
        product = Product.query.get_or_404(product_id)
        return jsonify({
            'success': True,
            'product': product.to_dict()
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 404

@products_bp.route('/products/categories', methods=['GET'])
def get_categories():
    """Get all available product categories"""
    try:
        categories = db.session.query(Product.category).distinct().all()
        category_list = [cat[0] for cat in categories]
        
        return jsonify({
            'success': True,
            'categories': category_list
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@products_bp.route('/products/search', methods=['GET'])
def search_products():
    """Search products by name or description"""
    try:
        query = request.args.get('q', '').strip()
        
        if not query:
            return jsonify({
                'success': False,
                'error': 'Search query is required'
            }), 400
        
        products = Product.query.filter(
            db.or_(
                Product.name.contains(query),
                Product.description.contains(query)
            ),
            Product.in_stock == True
        ).all()
        
        return jsonify({
            'success': True,
            'products': [product.to_dict() for product in products],
            'query': query
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

