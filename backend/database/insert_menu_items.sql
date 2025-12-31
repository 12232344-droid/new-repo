-- Insert sample menu items into the menu table with images for all items

INSERT INTO `menu` (`title`, `category`, `description`, `price`, `image`) VALUES
-- Main Course
('Spaghetti Carbonara', 'Main Course', 'Classic Italian pasta with eggs, hard cheese, cured pork, and black pepper. Rich and creamy sauce.', 15.99, '/images/spagety.jpg'),
('Margherita Pizza', 'Main Course', 'Traditional Neapolitan pizza with San Marzano tomatoes, fresh mozzarella, basil, salt, and olive oil.', 12.50, '/images/pizza.jpg'),
('Cheeseburger Deluxe', 'Main Course', 'Juicy beef patty, cheddar cheese, lettuce, tomato, onion, and pickles on a brioche bun. Served with fries.', 13.99, '/images/burger.jpg'),
('Grilled Chicken Breast', 'Main Course', 'Tender grilled chicken breast marinated in herbs and spices, served with roasted vegetables and mashed potatoes.', 16.99, 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=800&h=600&fit=crop'),
('Beef Steak', 'Main Course', 'Premium cut of beef, grilled to perfection. Served with roasted potatoes and seasonal vegetables.', 24.99, 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop'),
('Salmon Fillet', 'Main Course', 'Fresh Atlantic salmon fillet, pan-seared and served with lemon butter sauce, rice, and steamed vegetables.', 22.99, 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop'),
('BBQ Ribs', 'Main Course', 'Slow-cooked pork ribs glazed with our signature BBQ sauce. Served with coleslaw and cornbread.', 19.99, 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=800&h=600&fit=crop'),
('Pasta Primavera', 'Main Course', 'Fresh pasta with seasonal vegetables in a light cream sauce. Vegetarian option available.', 15.99, 'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=800&h=600&fit=crop'),
('Chicken Parmesan', 'Main Course', 'Breaded chicken breast topped with marinara sauce and melted mozzarella cheese. Served with spaghetti.', 18.99, 'https://images.unsplash.com/photo-1606312619070-d48b4d7c92b1?w=800&h=600&fit=crop'),
('Fish and Chips', 'Main Course', 'Beer-battered cod with crispy French fries, served with tartar sauce and lemon.', 16.99, 'https://images.unsplash.com/photo-1544943942-4a8b37348f02?w=800&h=600&fit=crop'),

-- Appetizers
('Caesar Salad', 'Appetizer', 'Crisp romaine lettuce, croutons, Parmesan cheese, and our house-made Caesar dressing.', 9.75, '/images/salad.jpg'),
('Bruschetta', 'Appetizer', 'Toasted bread topped with fresh tomatoes, garlic, basil, and extra virgin olive oil.', 8.50, 'https://images.unsplash.com/photo-1572441713132-51c75654db73?w=800&h=600&fit=crop'),
('Mozzarella Sticks', 'Appetizer', 'Golden fried mozzarella cheese sticks served with marinara sauce.', 7.99, 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop'),
('Chicken Wings', 'Appetizer', 'Crispy chicken wings tossed in your choice of buffalo, BBQ, or honey mustard sauce. Served with celery and blue cheese dip.', 10.99, 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&h=600&fit=crop'),
('French Onion Soup', 'Appetizer', 'Traditional French onion soup topped with melted Gruyère cheese and croutons.', 8.99, 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop'),
('Spring Rolls', 'Appetizer', 'Crispy vegetable spring rolls served with sweet and sour dipping sauce.', 6.99, 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&h=600&fit=crop'),
('Nachos', 'Appetizer', 'Crispy tortilla chips topped with melted cheese, jalapeños, sour cream, and salsa.', 9.99, 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800&h=600&fit=crop'),
('Garlic Bread', 'Appetizer', 'Toasted bread brushed with garlic butter and herbs.', 5.99, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=600&fit=crop'),

-- Desserts
('Chocolate Lava Cake', 'Dessert', 'Rich chocolate cake with a molten chocolate center, served with a scoop of vanilla ice cream.', 7.99, '/images/cake.jpg'),
('Tiramisu', 'Dessert', 'Classic Italian dessert made with coffee-soaked ladyfingers, mascarpone cheese, and cocoa powder.', 8.50, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=600&fit=crop'),
('Cheesecake', 'Dessert', 'Creamy New York-style cheesecake with a graham cracker crust. Served with fresh berries.', 8.99, 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800&h=600&fit=crop'),
('Ice Cream Sundae', 'Dessert', 'Three scoops of vanilla ice cream topped with hot fudge, whipped cream, and a cherry.', 6.99, 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&h=600&fit=crop'),
('Apple Pie', 'Dessert', 'Homemade apple pie with a flaky crust, served warm with vanilla ice cream.', 7.50, 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&h=600&fit=crop'),
('Crème Brûlée', 'Dessert', 'Classic French custard dessert with a caramelized sugar top.', 8.99, 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop'),
('Brownie with Ice Cream', 'Dessert', 'Warm chocolate brownie served with vanilla ice cream and chocolate sauce.', 7.99, 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&h=600&fit=crop'),

-- Beverages
('Fresh Orange Juice', 'Beverage', 'Freshly squeezed orange juice, served chilled.', 4.99, 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&h=600&fit=crop'),
('Iced Tea', 'Beverage', 'Refreshing iced tea, available in sweetened or unsweetened.', 3.99, 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&h=600&fit=crop'),
('Lemonade', 'Beverage', 'Fresh lemonade made with real lemons, served over ice.', 4.50, 'https://images.unsplash.com/photo-1523677011786-c91bf7cb7f63?w=800&h=600&fit=crop'),
('Coffee', 'Beverage', 'Freshly brewed coffee, available in regular or decaf.', 3.50, 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&h=600&fit=crop'),
('Cappuccino', 'Beverage', 'Espresso with steamed milk and a layer of frothed milk.', 5.99, 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&h=600&fit=crop'),
('Latte', 'Beverage', 'Espresso with steamed milk and a light layer of foam.', 5.99, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop'),
('Soft Drink', 'Beverage', 'Assorted soft drinks including cola, sprite, and orange soda.', 2.99, 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800&h=600&fit=crop'),
('Water', 'Beverage', 'Bottled still or sparkling water.', 2.50, 'https://images.unsplash.com/photo-1548839140-5a059ef6e54c?w=800&h=600&fit=crop');

