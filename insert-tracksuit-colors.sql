-- Add the BROWN / GREY / BURGUNDY colorways of the SCORPIONX tracksuit
-- (zip-up hoodie + track pants) to Supabase.
-- Black already exists (insert-black-tracksuit.sql).
-- Run this in your Supabase SQL Editor.
-- !! Adjust the stock quantities below to your real inventory before running. !!

INSERT INTO products (id, name, description, price, original_price, image) VALUES
('zipup-hoodie-brown', 'SCORPIONX ZIPUP HOODIE BROWN',
 'Premium quality cropped zip-up hoodie designed for comfort and style.', 250, 350, '/tracksuit/brown-hoodie-face-1.jpg'),
('zipup-hoodie-grey', 'SCORPIONX ZIPUP HOODIE GREY',
 'Premium quality cropped zip-up hoodie designed for comfort and style.', 250, 350, '/tracksuit/grey-hoodie-face-1.jpg'),
('zipup-hoodie-burgundy', 'SCORPIONX ZIPUP HOODIE BURGUNDY',
 'Premium quality cropped zip-up hoodie designed for comfort and style.', 250, 350, '/tracksuit/burgundy-hoodie-face-1.jpg'),
('track-pants-brown', 'SCORPIONX TRACK PANTS BROWN',
 'Premium quality track pants designed for comfort and style.', 270, 350, '/tracksuit/brown-pants-1.jpg'),
('track-pants-grey', 'SCORPIONX TRACK PANTS GREY',
 'Premium quality track pants designed for comfort and style.', 270, 350, '/tracksuit/grey-pants-1.jpg'),
('track-pants-burgundy', 'SCORPIONX TRACK PANTS BURGUNDY',
 'Premium quality track pants designed for comfort and style.', 270, 350, '/tracksuit/burgundy-pants-1.jpg')
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  original_price = EXCLUDED.original_price,
  image = EXCLUDED.image,
  updated_at = NOW();

-- STOCK (sizes: M, L, XL) – placeholder quantities, set your real numbers
INSERT INTO product_stock (product_id, size, quantity, low_stock_threshold) VALUES
('zipup-hoodie-brown',    'M', 20, 5), ('zipup-hoodie-brown',    'L', 20, 5), ('zipup-hoodie-brown',    'XL', 20, 5),
('zipup-hoodie-grey',     'M', 20, 5), ('zipup-hoodie-grey',     'L', 20, 5), ('zipup-hoodie-grey',     'XL', 20, 5),
('zipup-hoodie-burgundy', 'M', 20, 5), ('zipup-hoodie-burgundy', 'L', 20, 5), ('zipup-hoodie-burgundy', 'XL', 20, 5),
('track-pants-brown',     'M', 20, 5), ('track-pants-brown',     'L', 20, 5), ('track-pants-brown',     'XL', 20, 5),
('track-pants-grey',      'M', 20, 5), ('track-pants-grey',      'L', 20, 5), ('track-pants-grey',      'XL', 20, 5),
('track-pants-burgundy',  'M', 20, 5), ('track-pants-burgundy',  'L', 20, 5), ('track-pants-burgundy',  'XL', 20, 5)
ON CONFLICT (product_id, size) DO UPDATE SET
  quantity = EXCLUDED.quantity,
  low_stock_threshold = EXCLUDED.low_stock_threshold,
  updated_at = NOW();

-- Verify
SELECT product_id, size, quantity
FROM product_stock
WHERE product_id LIKE 'zipup-hoodie-%' OR product_id LIKE 'track-pants-%'
ORDER BY product_id, CASE size WHEN 'M' THEN 1 WHEN 'L' THEN 2 WHEN 'XL' THEN 3 END;
