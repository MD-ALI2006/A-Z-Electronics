USE az_electronics;

INSERT INTO orders (user_id) VALUES (1);

INSERT INTO order_items (order_id, product_id, quantity) VALUES
(1, 1, 1),
(1, 3, 1);
