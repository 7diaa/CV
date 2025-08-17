from flask import Blueprint, jsonify, request
from src.models.product import db, Product, Order
import json

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/admin/dashboard', methods=['GET'])
def get_dashboard_stats():
    """Get dashboard statistics for admin"""
    try:
        # Product statistics
        total_products = Product.query.count()
        coffee_products = Product.query.filter(Product.category == 'coffee').count()
        honey_products = Product.query.filter(Product.category == 'honey').count()
        out_of_stock = Product.query.filter(Product.in_stock == False).count()
        
        # Order statistics
        total_orders = Order.query.count()
        pending_orders = Order.query.filter(Order.status == 'pending').count()
        confirmed_orders = Order.query.filter(Order.status == 'confirmed').count()
        shipped_orders = Order.query.filter(Order.status == 'shipped').count()
        delivered_orders = Order.query.filter(Order.status == 'delivered').count()
        
        # Revenue statistics
        total_revenue = db.session.query(db.func.sum(Order.total)).scalar() or 0
        monthly_revenue = db.session.query(db.func.sum(Order.total)).filter(
            db.func.strftime('%Y-%m', Order.created_at) == db.func.strftime('%Y-%m', db.func.current_timestamp())
        ).scalar() or 0
        
        # Top selling products (based on order frequency)
        # This is a simplified version - in a real app you'd track individual product sales
        top_products = Product.query.order_by(Product.rating.desc()).limit(5).all()
        
        # Recent orders
        recent_orders = Order.query.order_by(Order.created_at.desc()).limit(10).all()
        
        return jsonify({
            'products': {
                'total': total_products,
                'coffee': coffee_products,
                'honey': honey_products,
                'outOfStock': out_of_stock
            },
            'orders': {
                'total': total_orders,
                'pending': pending_orders,
                'confirmed': confirmed_orders,
                'shipped': shipped_orders,
                'delivered': delivered_orders
            },
            'revenue': {
                'total': total_revenue,
                'monthly': monthly_revenue
            },
            'topProducts': [product.to_dict() for product in top_products],
            'recentOrders': [order.to_dict() for order in recent_orders]
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/admin/products/bulk', methods=['POST'])
def bulk_create_products():
    """Bulk create products for initial setup"""
    try:
        products_data = request.get_json()
        
        if not isinstance(products_data, list):
            return jsonify({'error': 'Expected a list of products'}), 400
        
        created_products = []
        
        for product_data in products_data:
            product = Product(
                name=product_data['name'],
                name_en=product_data['nameEn'],
                price=product_data['price'],
                original_price=product_data.get('originalPrice'),
                category=product_data['category'],
                image=product_data['image'],
                images=json.dumps(product_data.get('images', [])),
                description=product_data['description'],
                description_en=product_data['descriptionEn'],
                origin=product_data['origin'],
                weight=product_data['weight'],
                rating=product_data.get('rating', 0.0),
                reviews=product_data.get('reviews', 0),
                in_stock=product_data.get('inStock', True),
                features=json.dumps(product_data.get('features', []))
            )
            
            db.session.add(product)
            created_products.append(product)
        
        db.session.commit()
        
        return jsonify({
            'message': f'Successfully created {len(created_products)} products',
            'products': [product.to_dict() for product in created_products]
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/admin/inventory/update', methods=['PUT'])
def update_inventory():
    """Update product inventory status"""
    try:
        data = request.get_json()
        product_id = data.get('productId')
        in_stock = data.get('inStock')
        
        if product_id is None or in_stock is None:
            return jsonify({'error': 'Product ID and stock status are required'}), 400
        
        product = Product.query.get_or_404(product_id)
        product.in_stock = in_stock
        
        db.session.commit()
        
        return jsonify({
            'message': 'Inventory updated successfully',
            'product': product.to_dict()
        })
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@admin_bp.route('/admin/orders/export', methods=['GET'])
def export_orders():
    """Export orders data (simplified version)"""
    try:
        start_date = request.args.get('start_date')
        end_date = request.args.get('end_date')
        status = request.args.get('status')
        
        query = Order.query
        
        if start_date:
            query = query.filter(Order.created_at >= start_date)
        if end_date:
            query = query.filter(Order.created_at <= end_date)
        if status:
            query = query.filter(Order.status == status)
        
        orders = query.order_by(Order.created_at.desc()).all()
        
        # In a real application, you would generate CSV/Excel file
        # For now, just return JSON data
        return jsonify({
            'orders': [order.to_dict() for order in orders],
            'total': len(orders),
            'exportDate': db.func.current_timestamp()
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

