-- Idempotent demo-only seed. Never run this as production tenant provisioning.
insert into public.businesses(id,slug,name,tagline,description,business_type,currency,timezone,is_demo)
values('00000000-0000-4000-8000-000000000001','morrow-and-bloom','Morrow & Bloom Café','Good coffee. Better mornings.','A neighborhood bakery and specialty café serving artisan bread, pastries, and coffee.','cafe','USD','America/New_York',true)
on conflict(id) do update set name=excluded.name;
insert into public.business_features(business_id,service_package,menu_enabled,cart_enabled,checkout_enabled,booking_enabled,delivery_enabled,pickup_enabled,catering_enabled,events_enabled,gallery_enabled,customer_accounts_enabled,analytics_enabled)
values('00000000-0000-4000-8000-000000000001','HOSPITALITY_PRO',true,true,true,true,true,true,true,true,true,true,true) on conflict(business_id) do nothing;
insert into public.business_settings(business_id,status,revision,settings,published_at) values('00000000-0000-4000-8000-000000000001','published',1,'{"demo":true,"taxRateBasisPoints":887}',now()) on conflict do nothing;
insert into public.business_themes(business_id,status,revision,tokens,published_at) values('00000000-0000-4000-8000-000000000001','published',1,'{"background":"#F4EEE4","surface":"#FAF7F2","primary":"#A34F3D","foreground":"#29231F"}',now()) on conflict do nothing;

with source(slug,name,description,image_url,sort_order) as (values
 ('coffee','Coffee','Espresso classics and slow mornings.','/demo/products/coffee.jpg',0),('matcha','Matcha','Vibrant, smooth, and made to order.','/demo/products/matcha.jpg',1),
 ('pastries','Pastries','Laminated by hand, baked every morning.','/demo/products/pastries.jpg',2),('artisan-bread','Artisan Bread','Naturally leavened with time and care.','/demo/products/bread.jpg',3),
 ('breakfast','Breakfast','A generous start to the day.','/demo/products/breakfast.jpg',4),('lunch','Lunch','Seasonal plates and café sandwiches.','/demo/products/lunch.jpg',5),
 ('desserts','Desserts','A little something for the afternoon.','/demo/products/desserts.jpg',6),('refreshments','Refreshments','Bright, cooling, and comforting pours.','/demo/products/refreshments.jpg',7),
 ('seasonal-specials','Seasonal Specials','Here for a good time, not a long time.','/demo/products/seasonal.jpg',8))
insert into public.categories(business_id,slug,name,description,image_url,sort_order)
select '00000000-0000-4000-8000-000000000001',* from source on conflict(business_id,slug) do update set name=excluded.name,description=excluded.description;

with source(category_slug,name,price) as (values
 ('coffee','Espresso',325),('coffee','Double Espresso',425),('coffee','Americano',400),('coffee','Cappuccino',525),('coffee','Flat White',550),('coffee','Café Latte',575),('coffee','Vanilla Latte',625),('coffee','Caramel Latte',650),('coffee','Spanish Latte',675),('coffee','Mocha',650),('coffee','Cold Brew',550),('coffee','Iced Brown Sugar Latte',675),
 ('matcha','Classic Matcha Latte',650),('matcha','Iced Matcha Latte',675),('matcha','Strawberry Matcha',750),('matcha','Vanilla Matcha',700),('matcha','Coconut Matcha',725),('matcha','Blueberry Matcha',750),
 ('pastries','Butter Croissant',425),('pastries','Chocolate Croissant',495),('pastries','Almond Croissant',575),('pastries','Pistachio Croissant',650),('pastries','Seasonal Fruit Danish',550),('pastries','Cinnamon Morning Bun',525),('pastries','Blueberry Muffin',450),('pastries','Chocolate Chip Cookie',375),('pastries','Banana Bread',475),('pastries','Lemon Loaf',450),
 ('artisan-bread','Country Sourdough',900),('artisan-bread','French Baguette',550),('artisan-bread','Rosemary Focaccia',750),('artisan-bread','Multigrain Sourdough',1000),
 ('breakfast','Avocado Toast',1250),('breakfast','Egg & Cheese Croissant',950),('breakfast','Smoked Salmon Toast',1500),('breakfast','Breakfast Brioche Sandwich',1150),('breakfast','Greek Yogurt & Granola',900),('breakfast','French Toast',1350),('breakfast','Breakfast Burrito',1275),
 ('lunch','Turkey & Brie Sandwich',1450),('lunch','Caprese Sandwich',1250),('lunch','Chicken Pesto Sandwich',1475),('lunch','Roasted Vegetable Focaccia',1350),('lunch','Burrata Salad',1550),('lunch','Classic Caesar Salad',1200),('lunch','Soup of the Day',850),
 ('desserts','Basque Cheesecake',850),('desserts','Chocolate Tart',750),('desserts','Tiramisu',800),('desserts','Strawberry Shortcake',850),('desserts','Pistachio Cake',875),
 ('refreshments','Fresh Orange Juice',600),('refreshments','Sparkling Lemonade',550),('refreshments','Strawberry Lemonade',625),('refreshments','Iced Hibiscus Tea',525),('refreshments','Chai Latte',600),('refreshments','Hot Chocolate',550),
 ('seasonal-specials','Honey Lavender Latte',725),('seasonal-specials','Maple Cinnamon Latte',700),('seasonal-specials','Strawberry Cream Croissant',750),('seasonal-specials','Pistachio Cream Latte',750))
insert into public.products(business_id,category_id,name,slug,description,short_description,base_price_cents,image_url,is_featured,is_seasonal,is_available,is_demo,sort_order)
select c.business_id,c.id,s.name,lower(trim(both '-' from regexp_replace(lower(s.name),'[^a-z0-9]+','-','g'))),'Prepared fresh and served with care.','Prepared fresh and served with care.',s.price,c.image_url,s.name in ('Cappuccino','Butter Croissant','Seasonal Fruit Danish','Cinnamon Morning Bun','Country Sourdough'),s.category_slug='seasonal-specials',s.name<>'Pistachio Cake',true,row_number() over(order by s.name)
from source s join public.categories c on c.slug=s.category_slug and c.business_id='00000000-0000-4000-8000-000000000001'
on conflict(business_id,slug) do update set base_price_cents=excluded.base_price_cents,category_id=excluded.category_id,is_demo=true;
