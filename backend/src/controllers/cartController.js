const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product', 'name images inventory price slug');

    if (!cart) {
      return res.status(200).json({
        success: true,
        data: {
          cart: {
            items: [],
            itemCount: 0,
            subtotal: 0,
            total: 0,
            discountAmount: 0
          }
        }
      });
    }

    res.status(200).json({
      success: true,
      data: { cart }
    });
  } catch (error) {
    next(error);
  }
};

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    // Check if product exists and has inventory
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (product.inventory < quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient inventory. Only ${product.inventory} available`
      });
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    await cart.addItem(productId, quantity, product.price);

    // Emit real-time update
    const io = req.app.get('io');
    io.emit('cart-updated', { userId: req.user._id });

    res.status(200).json({
      success: true,
      message: 'Product added to cart',
      data: { cart }
    });
  } catch (error) {
    next(error);
  }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    // Check inventory if increasing quantity
    if (quantity > item.quantity) {
      const product = await Product.findById(item.product);
      const quantityIncrease = quantity - item.quantity;
      
      if (product.inventory < quantityIncrease) {
        return res.status(400).json({
          success: false,
          message: `Insufficient inventory. Only ${product.inventory} available`
        });
      }
    }

    await cart.updateItemQuantity(item.product, quantity);

    // Emit real-time update
    const io = req.app.get('io');
    io.emit('cart-updated', { userId: req.user._id });

    res.status(200).json({
      success: true,
      message: 'Cart updated successfully',
      data: { cart }
    });
  } catch (error) {
    next(error);
  }
};

exports.removeFromCart = async (req, res, next) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }

    const item = cart.items.id(itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    await cart.removeItem(item.product);

    // Emit real-time update
    const io = req.app.get('io');
    io.emit('cart-updated', { userId: req.user._id });

    res.status(200).json({
      success: true,
      message: 'Item removed from cart',
      data: { cart }
    });
  } catch (error) {
    next(error);
  }
};

exports.clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    
    if (cart) {
      await cart.clear();

      // Emit real-time update
      const io = req.app.get('io');
      io.emit('cart-updated', { userId: req.user._id });
    }

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully'
    });
  } catch (error) {
    next(error);
  }
};