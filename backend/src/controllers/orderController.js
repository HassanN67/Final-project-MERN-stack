const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.createOrder = async (req, res, next) => {
  const session = await Order.startSession();
  
  try {
    session.startTransaction();

    const { shippingAddress, paymentMethod, notes } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }

    // Validate inventory and prepare order items
    const orderItems = [];
    let subtotal = 0;

    for (const cartItem of cart.items) {
      const product = cartItem.product;
      
      if (product.inventory < cartItem.quantity) {
        throw new Error(`Insufficient inventory for ${product.name}. Available: ${product.inventory}`);
      }

      // Update product inventory
      product.inventory -= cartItem.quantity;
      product.salesCount += cartItem.quantity;
      await product.save({ session });

      orderItems.push({
        product: product._id,
        name: product.name,
        price: cartItem.price,
        quantity: cartItem.quantity,
        image: product.images[0]?.url
      });

      subtotal += cartItem.price * cartItem.quantity;
    }

    // Calculate totals
    const tax = subtotal * 0.1; // 10% tax for example
    const shipping = 0; // Free shipping for example
    const total = subtotal + tax + shipping;

    // Create order
    const order = new Order({
      user: req.user._id,
      items: orderItems,
      subtotal,
      tax,
      shipping,
      total,
      paymentMethod,
      shippingAddress,
      notes: { customer: notes }
    });

    await order.save({ session });

    // Clear cart
    await cart.clear();
    await cart.save({ session });

    // Commit transaction
    await session.commitTransaction();

    // Emit real-time updates
    const io = req.app.get('io');
    io.emit('order-created', { orderId: order._id, userId: req.user._id });
    
    // Emit inventory updates for each product
    order.items.forEach(item => {
      io.emit('inventory-updated', { 
        productId: item.product, 
        newInventory: item.product.inventory 
      });
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: { order }
    });

  } catch (error) {
    await session.abortTransaction();
    next(error);
  } finally {
    session.endSession();
  }
};

exports.getOrders = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query;

    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .populate('items.product', 'name images');

    const total = await Order.countDocuments({ user: req.user._id });

    res.status(200).json({
      success: true,
      data: {
        orders,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('items.product', 'name images slug');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { order }
    });
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    await order.updateStatus(status, note);

    // Emit real-time update
    const io = req.app.get('io');
    io.emit('order-status-updated', { 
      orderId: order._id, 
      status: order.status,
      userId: order.user 
    });

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      data: { order }
    });
  } catch (error) {
    next(error);
  }
};