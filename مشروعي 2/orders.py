from flask import Blueprint, jsonify, request
from src.models.product import db, Order
import json
from datetime import datetime

orders_bp = Blueprint('orders', __name__)

@orders_bp.route('/orders', methods=['POST'])
def create_order():
    """Create a new order"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['customerName', 'customerEmail', 'customerPhone', 
                          'shippingAddress', 'city', 'paymentMethod', 
                          'subtotal', 'shippingCost', 'total', 'orderItems']
        
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Create order
        order = Order(
            customer_name=data['customerName'],
            customer_email=data['customerEmail'],
            customer_phone=data['customerPhone'],
            shipping_address=data['shippingAddress'],
            city=data['city'],
            postal_code=data.get('postalCode'),
            payment_method=data['paymentMethod'],
            subtotal=data['subtotal'],
            shipping_cost=data['shippingCost'],
            total=data['total'],
            order_items=json.dumps(data['orderItems']),
            status='pending'
        )
        
        db.session.add(order)
        db.session.commit()
        
        return jsonify({
            'message': 'Order created successfully',
            'orderId': order.id,
            'order': order.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/orders/<int:order_id>', methods=['GET'])
def get_order(order_id):
    """Get a single order by ID"""
    try:
        order = Order.query.get_or_404(order_id)
        return jsonify(order.to_dict())
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/orders', methods=['GET'])
def get_orders():
    """Get all orders (admin only)"""
    try:
        status = request.args.get('status')
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        query = Order.query
        
        if status:
            query = query.filter(Order.status == status)
        
        # Order by creation date (newest first)
        query = query.order_by(Order.created_at.desc())
        
        # Paginate results
        orders = query.paginate(
            page=page, 
            per_page=per_page, 
            error_out=False
        )
        
        return jsonify({
            'orders': [order.to_dict() for order in orders.items],
            'total': orders.total,
            'pages': orders.pages,
            'current_page': page,
            'per_page': per_page
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/orders/<int:order_id>/status', methods=['PUT'])
def update_order_status(order_id):
    """Update order status (admin only)"""
    try:
        order = Order.query.get_or_404(order_id)
        data = request.get_json()
        
        if 'status' not in data:
            return jsonify({'error': 'Status is required'}), 400
        
        valid_statuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']
        if data['status'] not in valid_statuses:
            return jsonify({'error': 'Invalid status'}), 400
        
        order.status = data['status']
        db.session.commit()
        
        return jsonify({
            'message': 'Order status updated successfully',
            'order': order.to_dict()
        })
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/orders/customer/<email>', methods=['GET'])
def get_customer_orders(email):
    """Get orders for a specific customer"""
    try:
        orders = Order.query.filter(Order.customer_email == email).order_by(Order.created_at.desc()).all()
        return jsonify([order.to_dict() for order in orders])
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@orders_bp.route('/orders/stats', methods=['GET'])
def get_order_stats():
    """Get order statistics (admin only)"""
    try:
        total_orders = Order.query.count()
        pending_orders = Order.query.filter(Order.status == 'pending').count()
        confirmed_orders = Order.query.filter(Order.status == 'confirmed').count()
        shipped_orders = Order.query.filter(Order.status == 'shipped').count()
        delivered_orders = Order.query.filter(Order.status == 'delivered').count()
        
        # Calculate total revenue
        total_revenue = db.session.query(db.func.sum(Order.total)).scalar() or 0
        
        # Get recent orders
        recent_orders = Order.query.order_by(Order.created_at.desc()).limit(10).all()
        
        return jsonify({
            'totalOrders': total_orders,
            'pendingOrders': pending_orders,
            'confirmedOrders': confirmed_orders,
            'shippedOrders': shipped_orders,
            'deliveredOrders': delivered_orders,
            'totalRevenue': total_revenue,
            'recentOrders': [order.to_dict() for order in recent_orders]
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

