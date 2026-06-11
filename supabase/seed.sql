insert into products (
  name,
  category,
  option_text,
  price,
  display_location,
  sales_status,
  low_stock_threshold,
  is_priority
) values
  ('Basic White T-Shirt', 'Apparel', 'White / M', 19000, 'Front shelf A', 'active', 3, true),
  ('Black Cotton Cap', 'Accessories', 'Black', 15000, 'Wall rack B', 'active', 2, false),
  ('Canvas Tote Bag', 'Bags', 'Natural', 24000, 'Checkout display', 'active', 4, true);
