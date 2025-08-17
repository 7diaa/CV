from flask import Blueprint, jsonify, request
from src.models.order import Order, db
from src.models.product import Product
import json

orders_bp = Blueprint('orders', __name__)

@orders_bp.route('/orders', methods=['POST'])
def create_order():
    """Create a new order"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['customer_name', 'customer_phone', 'customer_address', 'items']
        for field in required_fields:
            if not data.get(field):
                return jsonify({
                    'success': False,
                    'error': f'Field {field} is required'
                }), 400
        
        # Validate items and calculate total
        items = data['items']
        if not items or not isinstance(items, list):
            return jsonify({
                'success': False,
                'error': 'Items must be a non-empty list'
            }), 400
        
        total_amount = 0
        validated_items = []
        
        for item in items:
            if not all(key in item for key in ['id', 'quantity']):
                return jsonify({
                    'success': False,
                    'error': 'Each item must have id and quantity'
                }), 400
            
            # Get product from database to validate and get current price
            product = Product.query.get(item['id'])
            if not product:
                return jsonify({
                    'success': False,
                    'error': f'Product with id {item["id"]} not found'
                }), 404
            
            if not product.in_stock:
                return jsonify({
                    'success': False,
                    'error': f'Product {product.name} is out of stock'
                }), 400
            
            quantity = int(item['quantity'])
            if quantity <= 0:
                return jsonify({
                    'success': False,
                    'error': 'Quantity must be greater than 0'
                }), 400
            
            item_total = product.price * quantity
            total_amount += item_total
            
            validated_items.append({
                'id': product.id,
                'name': product.name,
                'price': product.price,
                'quantity': quantity,
                'total': item_total
            })
        
        # Create order
        order = Order(
            customer_name=data['customer_name'],
            customer_phone=data['customer_phone'],
            customer_email=data.get('customer_email', ''),
            customer_address=data['customer_address'],
            notes=data.get('notes', ''),
            total_amount=total_amount
        )
        
        order.set_items(validated_items)
        
        db.session.add(order)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Order created successfully',
            'order': order.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@orders_bp.route('/orders/<int:order_id>', methods=['GET'])
def get_order(order_id):
    """Get a specific order by ID"""
    try:
        order = Order.query.get_or_404(order_id)
        return jsonify({
            'success': True,
            'order': order.to_dict()
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 404

@orders_bp.route('/orders', methods=['GET'])
def get_orders():
    """Get all orders (for admin use)"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        status = request.args.get('status')
        
        query = Order.query
        
        if status:
            query = query.filter_by(status=status)
        
        orders = query.order_by(Order.created_at.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'success': True,
            'orders': [order.to_dict() for order in orders.items],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': orders.total,
                'pages': orders.pages,
                'has_next': orders.has_next,
                'has_prev': orders.has_prev
            }
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@orders_bp.route('/orders/<int:order_id>/status', methods=['PUT'])
def update_order_status(order_id):
    """Update order status (for admin use)"""
    try:
        data = request.get_json()
        new_status = data.get('status')
        
        valid_statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
        if new_status not in valid_statuses:
            return jsonify({
                'success': False,
                'error': f'Status must be one of: {", ".join(valid_statuses)}'
            }), 400
        
        order = Order.query.get_or_404(order_id)
        order.status = new_status
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Order status updated successfully',
            'order': order.to_dict()
        })
        
    except Exception as e:
        db.session.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

