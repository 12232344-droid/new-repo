const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all orders
router.get('/', async (req, res) => {
  try {
    const [orders] = await db.execute(
      'SELECT * FROM orders ORDER BY createdAt DESC'
    );

    const ordersWithItems = await Promise.all(
      orders.map(async (order) => {
        const [items] = await db.execute(
          `SELECT oi.*, m.title, m.image, m.price 
           FROM order_items oi 
           JOIN menu m ON oi.menu_id = m.id 
           WHERE oi.order_id = ?`,
          [order.id]
        );

        return {
          ...order,
          total_amount: parseFloat(order.total_amount),
          items: items.map(item => ({
            id: item.id,
            menu_id: item.menu_id,
            title: item.title,
            image: item.image,
            price: parseFloat(item.price),
            quantity: item.quantity
          }))
        };
      })
    );

    res.json(ordersWithItems);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// GET single order
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [orders] = await db.execute('SELECT * FROM orders WHERE id = ?', [id]);

    if (orders.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const [items] = await db.execute(
      `SELECT oi.*, m.title, m.image, m.price 
       FROM order_items oi 
       JOIN menu m ON oi.menu_id = m.id 
       WHERE oi.order_id = ?`,
      [id]
    );

    res.json({
      ...orders[0],
      total_amount: parseFloat(orders[0].total_amount),
      items: items.map(item => ({
        id: item.id,
        menu_id: item.menu_id,
        title: item.title,
        image: item.image,
        price: parseFloat(item.price),
        quantity: item.quantity
      }))
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// POST create new order
router.post('/', async (req, res) => {
  try {
    const { shippingAddress = 'Cash on Delivery', paymentMethod = 'Cash on Delivery', cartItems } = req.body;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate total amount
    let totalAmount = 0;
    for (const item of cartItems) {
      const [menus] = await db.execute('SELECT price FROM menu WHERE id = ?', [item.menu_id || item.id]);
      if (menus.length === 0) {
        return res.status(404).json({ error: `Menu item with ID ${item.menu_id || item.id} not found` });
      }
      totalAmount += parseFloat(menus[0].price) * item.quantity;
    }

    const connection = await db.getConnection();
    await connection.beginTransaction();

    try {
      // Create order
      const [orderResult] = await connection.execute(
        'INSERT INTO orders (total_amount, shipping_address, payment_method, status) VALUES (?, ?, ?, ?)',
        [totalAmount, shippingAddress, paymentMethod, 'pending']
      );

      const orderId = orderResult.insertId;

      // Add order items
      for (const item of cartItems) {
        const menuId = item.menu_id || item.id;
        await connection.execute(
          'INSERT INTO order_items (order_id, menu_id, quantity) VALUES (?, ?, ?)',
          [orderId, menuId, item.quantity]
        );
      }

      // Clear cart
      await connection.execute('DELETE FROM cart');

      await connection.commit();
      connection.release();

      // Fetch created order with items
      const [orders] = await db.execute('SELECT * FROM orders WHERE id = ?', [orderId]);
      const [items] = await db.execute(
        `SELECT oi.*, m.title, m.image, m.price 
         FROM order_items oi 
         JOIN menu m ON oi.menu_id = m.id 
         WHERE oi.order_id = ?`,
        [orderId]
      );

      res.status(201).json({
        ...orders[0],
        total_amount: parseFloat(orders[0].total_amount),
        items: items.map(item => ({
          id: item.id,
          menu_id: item.menu_id,
          title: item.title,
          image: item.image,
          price: parseFloat(item.price),
          quantity: item.quantity
        }))
      });
    } catch (error) {
      await connection.rollback();
      connection.release();
      throw error;
    }
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// PUT update order status
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const [existing] = await db.execute('SELECT * FROM orders WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    await db.execute('UPDATE orders SET status = ? WHERE id = ?', [status, id]);

    const [updated] = await db.execute('SELECT * FROM orders WHERE id = ?', [id]);

    res.json({
      ...updated[0],
      total_amount: parseFloat(updated[0].total_amount),
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

module.exports = router;
