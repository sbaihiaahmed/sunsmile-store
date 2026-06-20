/* ===== SUNSMILE STORE - Data Layer ===== */

const StoreData = {
  products: [],
  cart: [],
  orders: [],

  init() {
    this.loadProducts();
    this.loadCart();
    this.loadOrders();
  },

  // ========== PRODUCTS ==========
  defaultProducts: [
    // ---- PROMOTIONS (15 products) ----
    { id: 'p1', name: 'فستان سهرة أنيق', nameEn: 'Elegant Evening Dress', category: 'promotions', price: 650, oldPrice: 950, discount: 32, description: 'فستان سهرة فاخر بتصميم عصري وأنيق، مناسب للمناسبات الخاصة والحفلات.', descriptionEn: 'Luxurious evening dress with a modern and elegant design, perfect for special occasions.', images: ['images/placeholders/product-1.jpg', 'images/placeholders/product-1a.jpg', 'images/placeholders/product-1b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#E91E63','#1E3A8A','#000000','#FFFFFF'] },
    { id: 'p2', name: 'قفطان مطرز فاخر', nameEn: 'Luxurious Embroidered Caftan', category: 'promotions', price: 780, oldPrice: 1200, discount: 35, description: 'قفطان تقليدي بتطريز يدوي فاخر، خامة حريرية عالية الجودة.', descriptionEn: 'Traditional caftan with luxurious hand embroidery, high quality silk fabric.', images: ['images/placeholders/product-2.jpg', 'images/placeholders/product-2a.jpg', 'images/placeholders/product-2b.jpg'], sizes: ['S','M','L','XL','2XL'], colors: ['#800020','#1E3A8A','#FFD700','#000000'] },
    { id: 'p3', name: 'فستان كوكتيل قصير', nameEn: 'Short Cocktail Dress', category: 'promotions', price: 450, oldPrice: 700, discount: 36, description: 'فستان كوكتيل قصير بتصميم جذاب، مناسب للحفلات والمناسبات المسائية.', descriptionEn: 'Short cocktail dress with an attractive design, perfect for parties and evening events.', images: ['images/placeholders/product-3.jpg', 'images/placeholders/product-3a.jpg', 'images/placeholders/product-3b.jpg'], sizes: ['XS','S','M','L'], colors: ['#E91E63','#FF69B4','#1E3A8A','#FFFFFF'] },
    { id: 'p4', name: 'فستان زفاف أبيض', nameEn: 'White Wedding Dress', category: 'promotions', price: 1500, oldPrice: 2200, discount: 32, description: 'فستان زفاف أبيض فاخر بتطريز ذهبي، تصميم أميري ساحر.', descriptionEn: 'Luxurious white wedding dress with gold embroidery, enchanting princess design.', images: ['images/placeholders/product-4.jpg', 'images/placeholders/product-4a.jpg', 'images/placeholders/product-4b.jpg'], sizes: ['S','M','L','XL'], colors: ['#FFFFFF','#FFFAF0'] },
    { id: 'p5', name: 'قفطان صيفي ملون', nameEn: 'Colorful Summer Caftan', category: 'promotions', price: 380, oldPrice: 580, discount: 34, description: 'قفطان صيفي خفيف بألوان زاهية ونقوش عصرية.', descriptionEn: 'Light summer caftan with vibrant colors and modern patterns.', images: ['images/placeholders/product-5.jpg', 'images/placeholders/product-5a.jpg', 'images/placeholders/product-5b.jpg'], sizes: ['S','M','L','XL'], colors: ['#FF69B4','#00BFFF','#FFD700','#FF4500'] },
    { id: 'p6', name: 'فستان مسائي طويل', nameEn: 'Long Evening Dress', category: 'promotions', price: 720, oldPrice: 1100, discount: 35, description: 'فستان مسائي طويل بقصة أميرية، قماش مخمل فاخر.', descriptionEn: 'Long evening dress with a princess cut, luxurious velvet fabric.', images: ['images/placeholders/product-6.jpg', 'images/placeholders/product-6a.jpg', 'images/placeholders/product-6b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#1E3A8A','#800020','#000000','#E91E63'] },
    { id: 'p7', name: 'فستان خطوبة وردي', nameEn: 'Pink Engagement Dress', category: 'promotions', price: 890, oldPrice: 1350, discount: 34, description: 'فستان خطوبة وردي ناعم بتطريزات لؤلؤية.', descriptionEn: 'Soft pink engagement dress with pearl embellishments.', images: ['images/placeholders/product-7.jpg', 'images/placeholders/product-7a.jpg', 'images/placeholders/product-7b.jpg'], sizes: ['S','M','L','XL'], colors: ['#FF69B4','#E91E63','#FFB6C1','#FFFFFF'] },
    { id: 'p8', name: 'قفطان مغربي أصيل', nameEn: 'Authentic Moroccan Caftan', category: 'promotions', price: 920, oldPrice: 1400, discount: 34, description: 'قفطان مغربي تقليدي بتطريز فضية وذهبية.', descriptionEn: 'Traditional Moroccan caftan with silver and gold embroidery.', images: ['images/placeholders/product-8.jpg', 'images/placeholders/product-8a.jpg', 'images/placeholders/product-8b.jpg'], sizes: ['S','M','L','XL','2XL'], colors: ['#800020','#1E3A8A','#FFD700','#FFFFFF'] },
    { id: 'p9', name: 'فستان سهرة أحمر', nameEn: 'Red Evening Dress', category: 'promotions', price: 580, oldPrice: 880, discount: 34, description: 'فستان سهرة أحمر جريء بقصة عصرية.', descriptionEn: 'Bold red evening dress with a modern cut.', images: ['images/placeholders/product-9.jpg', 'images/placeholders/product-9a.jpg', 'images/placeholders/product-9b.jpg'], sizes: ['XS','S','M','L'], colors: ['#FF0000','#800020','#E91E63','#000000'] },
    { id: 'p10', name: 'فستان سهرة أزرق', nameEn: 'Blue Evening Dress', category: 'promotions', price: 620, oldPrice: 950, discount: 35, description: 'فستان سهرة أزرق ملكي فاخر بقصة أميرية.', descriptionEn: 'Luxurious royal blue evening dress with a princess cut.', images: ['images/placeholders/product-10.jpg', 'images/placeholders/product-10a.jpg', 'images/placeholders/product-10b.jpg'], sizes: ['S','M','L','XL'], colors: ['#1E3A8A','#4169E1','#000080','#000000'] },
    { id: 'p11', name: 'قفطان مخمل فاخر', nameEn: 'Luxurious Velvet Caftan', category: 'promotions', price: 850, oldPrice: 1300, discount: 35, description: 'قفطان مخمل فاخر بتطريز ذهبي ناعم.', descriptionEn: 'Luxurious velvet caftan with delicate gold embroidery.', images: ['images/placeholders/product-11.jpg', 'images/placeholders/product-11a.jpg', 'images/placeholders/product-11b.jpg'], sizes: ['S','M','L','XL','2XL'], colors: ['#800020','#1E3A8A','#000000','#006400'] },
    { id: 'p12', name: 'فستان حفلة أنيق', nameEn: 'Elegant Party Dress', category: 'promotions', price: 490, oldPrice: 750, discount: 35, description: 'فستان حفلة أنيق بقصة عصرية وألوان جذابة.', descriptionEn: 'Elegant party dress with a modern cut and attractive colors.', images: ['images/placeholders/product-12.jpg', 'images/placeholders/product-12a.jpg', 'images/placeholders/product-12b.jpg'], sizes: ['XS','S','M','L'], colors: ['#E91E63','#1E3A8A','#FFD700','#FFFFFF'] },
    { id: 'p13', name: 'فستان دانتيل ناعم', nameEn: 'Soft Lace Dress', category: 'promotions', price: 550, oldPrice: 820, discount: 33, description: 'فستان دانتيل ناعم ورومانسي بتصميم أنثوي.', descriptionEn: 'Soft and romantic lace dress with a feminine design.', images: ['images/placeholders/product-13.jpg', 'images/placeholders/product-13a.jpg', 'images/placeholders/product-13b.jpg'], sizes: ['S','M','L','XL'], colors: ['#FFFFFF','#FFB6C1','#E91E63','#000000'] },
    { id: 'p14', name: 'قفطان ملكي فاخر', nameEn: 'Royal Luxury Caftan', category: 'promotions', price: 1200, oldPrice: 1800, discount: 33, description: 'قفطان ملكي فاخر بأحجار كريمة وتطريز ذهبي.', descriptionEn: 'Royal luxury caftan with gemstones and gold embroidery.', images: ['images/placeholders/product-14.jpg', 'images/placeholders/product-14a.jpg', 'images/placeholders/product-14b.jpg'], sizes: ['S','M','L','XL','2XL'], colors: ['#800020','#FFD700','#1E3A8A','#FFFFFF'] },
    { id: 'p15', name: 'فستان سهرة أنيق', nameEn: 'Elegant Evening Gown', category: 'promotions', price: 680, oldPrice: 1050, discount: 35, description: 'فستان سهرة أنيق بقصة واسعة وتفاصيل ناعمة.', descriptionEn: 'Elegant evening gown with a wide cut and soft details.', images: ['images/placeholders/product-15.jpg', 'images/placeholders/product-15a.jpg', 'images/placeholders/product-15b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#1E3A8A','#E91E63','#000000','#FFD700'] },

    // ---- NEW ARRIVALS (30 products) ----
    { id: 'n1', name: 'فستان صيفي زهري', nameEn: 'Pink Summer Dress', category: 'new', price: 320, oldPrice: 0, discount: 0, description: 'فستان صيفي خفيف بألوان زهرية ناعمة.', descriptionEn: 'Light summer dress in soft pink colors.', images: ['images/placeholders/product-16.jpg', 'images/placeholders/product-16a.jpg', 'images/placeholders/product-16b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#FF69B4','#FFB6C1','#FFFFFF','#E91E63'] },
    { id: 'n2', name: 'قفطان صيفي أنيق', nameEn: 'Elegant Summer Caftan', category: 'new', price: 450, oldPrice: 0, discount: 0, description: 'قفطان صيفي أنيق بقصة عصرية.', descriptionEn: 'Elegant summer caftan with a modern cut.', images: ['images/placeholders/product-17.jpg', 'images/placeholders/product-17a.jpg', 'images/placeholders/product-17b.jpg'], sizes: ['S','M','L','XL'], colors: ['#1E3A8A','#FF69B4','#FFFFFF','#FFD700'] },
    { id: 'n3', name: 'فستان كاجوال', nameEn: 'Casual Dress', category: 'new', price: 280, oldPrice: 0, discount: 0, description: 'فستان كاجوال مريح للحياة اليومية.', descriptionEn: 'Comfortable casual dress for daily wear.', images: ['images/placeholders/product-18.jpg', 'images/placeholders/product-18a.jpg', 'images/placeholders/product-18b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#E91E63','#1E3A8A','#000000','#808080'] },
    { id: 'n4', name: 'فستان سهرة وردي', nameEn: 'Pink Evening Dress', category: 'new', price: 520, oldPrice: 0, discount: 0, description: 'فستان سهرة وردي فاخر بقصة أميرية.', descriptionEn: 'Luxurious pink evening dress with a princess cut.', images: ['images/placeholders/product-19.jpg', 'images/placeholders/product-19a.jpg', 'images/placeholders/product-19b.jpg'], sizes: ['S','M','L','XL'], colors: ['#E91E63','#FF69B4','#FFB6C1','#FFFFFF'] },
    { id: 'n5', name: 'قفطان بتطريز يدوي', nameEn: 'Hand-Embroidered Caftan', category: 'new', price: 680, oldPrice: 0, discount: 0, description: 'قفطان بتطريز يدوي تقليدي فاخر.', descriptionEn: 'Caftan with traditional hand embroidery.', images: ['images/placeholders/product-20.jpg', 'images/placeholders/product-20a.jpg', 'images/placeholders/product-20b.jpg'], sizes: ['S','M','L','XL','2XL'], colors: ['#800020','#1E3A8A','#000000','#FFD700'] },
    { id: 'n6', name: 'فستان ميدي أنيق', nameEn: 'Elegant Midi Dress', category: 'new', price: 380, oldPrice: 0, discount: 0, description: 'فستان ميدي أنيق بطول متوسط مناسب للمكاتب.', descriptionEn: 'Elegant midi dress suitable for office wear.', images: ['images/placeholders/product-21.jpg', 'images/placeholders/product-21a.jpg', 'images/placeholders/product-21b.jpg'], sizes: ['XS','S','M','L'], colors: ['#1E3A8A','#E91E63','#000000','#808080'] },
    { id: 'n7', name: 'فستان دانتيل أبيض', nameEn: 'White Lace Dress', category: 'new', price: 420, oldPrice: 0, discount: 0, description: 'فستان دانتيل أبيض ناعم ورومانسي.', descriptionEn: 'Soft and romantic white lace dress.', images: ['images/placeholders/product-22.jpg', 'images/placeholders/product-22a.jpg', 'images/placeholders/product-22b.jpg'], sizes: ['S','M','L','XL'], colors: ['#FFFFFF','#FFFAF0','#FFB6C1','#E91E63'] },
    { id: 'n8', name: 'قفطان حرير فاخر', nameEn: 'Luxurious Silk Caftan', category: 'new', price: 890, oldPrice: 0, discount: 0, description: 'قفطان حرير فاخر بلمسات عصرية.', descriptionEn: 'Luxurious silk caftan with modern touches.', images: ['images/placeholders/product-23.jpg', 'images/placeholders/product-23a.jpg', 'images/placeholders/product-23b.jpg'], sizes: ['S','M','L','XL'], colors: ['#FFD700','#1E3A8A','#E91E63','#000000'] },
    { id: 'n9', name: 'فستان سهرة أسود', nameEn: 'Black Evening Dress', category: 'new', price: 480, oldPrice: 0, discount: 0, description: 'فستان سهرة أسود كلاسيكي أنيق.', descriptionEn: 'Classic elegant black evening dress.', images: ['images/placeholders/product-24.jpg', 'images/placeholders/product-24a.jpg', 'images/placeholders/product-24b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#000000','#1E3A8A','#E91E63','#808080'] },
    { id: 'n10', name: 'فستان زفاف ضيفات', nameEn: 'Guest Wedding Dress', category: 'new', price: 350, oldPrice: 0, discount: 0, description: 'فستان مناسب لضيوف حفلات الزفاف.', descriptionEn: 'Dress suitable for wedding guests.', images: ['images/placeholders/product-25.jpg', 'images/placeholders/product-25a.jpg', 'images/placeholders/product-25b.jpg'], sizes: ['S','M','L','XL'], colors: ['#FF69B4','#1E3A8A','#FFD700','#FFFFFF'] },
    { id: 'n11', name: 'قفطان قصير عصري', nameEn: 'Modern Short Caftan', category: 'new', price: 390, oldPrice: 0, discount: 0, description: 'قفطان قصير بتصميم عصري وشبابي.', descriptionEn: 'Short caftan with a modern, youthful design.', images: ['images/placeholders/product-26.jpg', 'images/placeholders/product-26a.jpg', 'images/placeholders/product-26b.jpg'], sizes: ['S','M','L','XL'], colors: ['#E91E63','#1E3A8A','#FFFFFF','#000000'] },
    { id: 'n12', name: 'فستان خطوبة فاخر', nameEn: 'Luxury Engagement Dress', category: 'new', price: 1200, oldPrice: 0, discount: 0, description: 'فستان خطوبة فاخر بأحجار كريمة.', descriptionEn: 'Luxury engagement dress with gemstones.', images: ['images/placeholders/product-27.jpg', 'images/placeholders/product-27a.jpg', 'images/placeholders/product-27b.jpg'], sizes: ['S','M','L','XL'], colors: ['#FFFFFF','#FFD700','#E91E63','#1E3A8A'] },
    { id: 'n13', name: 'فستان ناعم بأكمام', nameEn: 'Soft Dress with Sleeves', category: 'new', price: 310, oldPrice: 0, discount: 0, description: 'فستان ناعم بأكمام طويلة مناسب للخريف.', descriptionEn: 'Soft dress with long sleeves suitable for autumn.', images: ['images/placeholders/product-28.jpg', 'images/placeholders/product-28a.jpg', 'images/placeholders/product-28b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#E91E63','#1E3A8A','#808080','#000000'] },
    { id: 'n14', name: 'قفطان بتطريز ذهبي', nameEn: 'Gold Embroidered Caftan', category: 'new', price: 750, oldPrice: 0, discount: 0, description: 'قفطان فاخر بتطريز ذهبي على قماش أسود.', descriptionEn: 'Luxurious caftan with gold embroidery on black fabric.', images: ['images/placeholders/product-29.jpg', 'images/placeholders/product-29a.jpg', 'images/placeholders/product-29b.jpg'], sizes: ['S','M','L','XL','2XL'], colors: ['#000000','#800020','#1E3A8A','#FFD700'] },
    { id: 'n15', name: 'فستان قطني مريح', nameEn: 'Comfortable Cotton Dress', category: 'new', price: 250, oldPrice: 0, discount: 0, description: 'فستان قطني مريح للاستخدام اليومي.', descriptionEn: 'Comfortable cotton dress for everyday use.', images: ['images/placeholders/product-30.jpg', 'images/placeholders/product-30a.jpg', 'images/placeholders/product-30b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#FFFFFF','#FF69B4','#1E3A8A','#FFD700'] },
    { id: 'n16', name: 'فستان سهرة تركواز', nameEn: 'Turquoise Evening Dress', category: 'new', price: 560, oldPrice: 0, discount: 0, description: 'فستان سهرة تركواز فاخر بقصة عصرية.', descriptionEn: 'Luxurious turquoise evening dress with a modern cut.', images: ['images/placeholders/product-31.jpg', 'images/placeholders/product-31a.jpg', 'images/placeholders/product-31b.jpg'], sizes: ['S','M','L','XL'], colors: ['#00CED1','#1E3A8A','#E91E63','#000000'] },
    { id: 'n17', name: 'قفطان دانتيل أنيق', nameEn: 'Elegant Lace Caftan', category: 'new', price: 620, oldPrice: 0, discount: 0, description: 'قفطان دانتيل أنيق بتصميم رومانسي.', descriptionEn: 'Elegant lace caftan with a romantic design.', images: ['images/placeholders/product-32.jpg', 'images/placeholders/product-32a.jpg', 'images/placeholders/product-32b.jpg'], sizes: ['S','M','L','XL'], colors: ['#FFFFFF','#FFB6C1','#E91E63','#000000'] },
    { id: 'n18', name: 'فستان رسمي طويل', nameEn: 'Formal Long Dress', category: 'new', price: 440, oldPrice: 0, discount: 0, description: 'فستان رسمي طويل مناسب للمناسبات الرسمية.', descriptionEn: 'Formal long dress suitable for formal occasions.', images: ['images/placeholders/product-33.jpg', 'images/placeholders/product-33a.jpg', 'images/placeholders/product-33b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#1E3A8A','#000000','#800020','#E91E63'] },
    { id: 'n19', name: 'فستان بأكمام جرس', nameEn: 'Bell Sleeve Dress', category: 'new', price: 340, oldPrice: 0, discount: 0, description: 'فستان بأكمام جرس أنثوية وناعمة.', descriptionEn: 'Dress with feminine and soft bell sleeves.', images: ['images/placeholders/product-34.jpg', 'images/placeholders/product-34a.jpg', 'images/placeholders/product-34b.jpg'], sizes: ['S','M','L','XL'], colors: ['#E91E63','#1E3A8A','#FFFFFF','#FFD700'] },
    { id: 'n20', name: 'قفطان مطرز ملون', nameEn: 'Colorful Embroidered Caftan', category: 'new', price: 550, oldPrice: 0, discount: 0, description: 'قفطان مطرز بألوان زاهية ونقوش تقليدية.', descriptionEn: 'Caftan embroidered with vibrant colors and traditional patterns.', images: ['images/placeholders/product-35.jpg', 'images/placeholders/product-35a.jpg', 'images/placeholders/product-35b.jpg'], sizes: ['S','M','L','XL','2XL'], colors: ['#FF4500','#FFD700','#1E3A8A','#008000'] },
    { id: 'n21', name: 'فستان ماكسي صيفي', nameEn: 'Summer Maxi Dress', category: 'new', price: 360, oldPrice: 0, discount: 0, description: 'فستان ماكسي صيفي طويل ومريح.', descriptionEn: 'Long and comfortable summer maxi dress.', images: ['images/placeholders/product-36.jpg', 'images/placeholders/product-36a.jpg', 'images/placeholders/product-36b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#FF69B4','#00BFFF','#FFFFFF','#FFD700'] },
    { id: 'n22', name: 'فستان سهرة بنفسجي', nameEn: 'Purple Evening Dress', category: 'new', price: 510, oldPrice: 0, discount: 0, description: 'فستان سهرة بنفسجي فاخر بقصة أنيقة.', descriptionEn: 'Luxurious purple evening dress with an elegant cut.', images: ['images/placeholders/product-37.jpg', 'images/placeholders/product-37a.jpg', 'images/placeholders/product-37b.jpg'], sizes: ['S','M','L','XL'], colors: ['#800080','#1E3A8A','#E91E63','#000000'] },
    { id: 'n23', name: 'قفطان صيفي قصير', nameEn: 'Short Summer Caftan', category: 'new', price: 290, oldPrice: 0, discount: 0, description: 'قفطان صيفي قصير بقصة مريحة.', descriptionEn: 'Short summer caftan with a comfortable cut.', images: ['images/placeholders/product-38.jpg', 'images/placeholders/product-38a.jpg', 'images/placeholders/product-38b.jpg'], sizes: ['S','M','L','XL'], colors: ['#E91E63','#FFFFFF','#1E3A8A','#FF69B4'] },
    { id: 'n24', name: 'فستان بتطريز ورد', nameEn: 'Rose Embroidered Dress', category: 'new', price: 400, oldPrice: 0, discount: 0, description: 'فستان بتطريز ورود ناعمة بألوان جذابة.', descriptionEn: 'Dress with soft rose embroidery in attractive colors.', images: ['images/placeholders/product-39.jpg', 'images/placeholders/product-39a.jpg', 'images/placeholders/product-39b.jpg'], sizes: ['XS','S','M','L','XL'], colors: ['#FFFFFF','#FFB6C1','#E91E63','#000000'] },
    { id: 'n25', name: 'فستان حفلة قصير', nameEn: 'Short Party Dress', category: 'new', price: 370, oldPrice: 0, discount: 0, description: 'فستان حفلة قصير بتصميم عصري جذاب.', descriptionEn: 'Short party dress with a modern, attractive design.', images: ['images/placeholders/product-40.jpg', 'images/placeholders/product-40a.jpg', 'images/placeholders/product-40b.jpg'], sizes: ['S','M','L'], colors: ['#E91E63','#1E3A8A','#FFD700','#000000'] },
    { id: 'n26', name: 'قفطان سهرة فاخر', nameEn: 'Luxury Evening Caftan', category: 'new', price: 980, oldPrice: 0, discount: 0, description: 'قفطان سهرة فاخر بتصميم ملكي.', descriptionEn: 'Luxury evening caftan with a royal design.', images: ['images/placeholders/product-41.jpg', 'images/placeholders/product-41a.jpg', 'images/placeholders/product-41b.jpg'], sizes: ['S','M','L','XL','2XL'], colors: ['#800020','#FFD700','#1E3A8A','#000000'] },
    { id: 'n27', name: 'فستان محتشم طويل', nameEn: 'Modest Long Dress', category: 'new', price: 330, oldPrice: 0, discount: 0, description: 'فستان محتشم طويل مناسب للمحجبات.', descriptionEn: 'Modest long dress suitable for hijabis.', images: ['images/placeholders/product-42.jpg', 'images/placeholders/product-42a.jpg', 'images/placeholders/product-42b.jpg'], sizes: ['S','M','L','XL','2XL'], colors: ['#1E3A8A','#E91E63','#000000','#808080'] },
    { id: 'n28', name: 'فستان بأكمام منفوشة', nameEn: 'Puff Sleeve Dress', category: 'new', price: 300, oldPrice: 0, discount: 0, description: 'فستان بأكمام منفوشة بتصميم رومانسي ناعم.', descriptionEn: 'Dress with puff sleeves in a soft romantic design.', images: ['images/placeholders/product-43.jpg', 'images/placeholders/product-43a.jpg', 'images/placeholders/product-43b.jpg'], sizes: ['XS','S','M','L'], colors: ['#FFFFFF','#FF69B4','#1E3A8A','#E91E63'] },
    { id: 'n29', name: 'قفطان بتطريز فضة', nameEn: 'Silver Embroidered Caftan', category: 'new', price: 820, oldPrice: 0, discount: 0, description: 'قفطان بتطريز فضية لامعة على قماش أزرق.', descriptionEn: 'Caftan with shimmering silver embroidery on blue fabric.', images: ['images/placeholders/product-44.jpg', 'images/placeholders/product-44a.jpg', 'images/placeholders/product-44b.jpg'], sizes: ['S','M','L','XL'], colors: ['#1E3A8A','#000000','#FFFFFF','#C0C0C0'] },
    { id: 'n30', name: 'فستان سهرة أنيق جديد', nameEn: 'New Elegant Evening Dress', category: 'new', price: 650, oldPrice: 0, discount: 0, description: 'فستان سهرة أنيق بتصميم حصري.', descriptionEn: 'Elegant evening dress with an exclusive design.', images: ['images/placeholders/product-45.jpg', 'images/placeholders/product-45a.jpg', 'images/placeholders/product-45b.jpg'], sizes: ['S','M','L','XL'], colors: ['#E91E63','#1E3A8A','#FFD700','#000000'] }
  ],

  loadProducts() {
    const stored = localStorage.getItem('sunsmile_products');
    if (stored) {
      this.products = JSON.parse(stored);
    } else {
      this.products = [...this.defaultProducts];
      this.saveProducts();
    }
  },

  saveProducts() {
    localStorage.setItem('sunsmile_products', JSON.stringify(this.products));
  },

  getProducts(category = null) {
    if (!category || category === 'all') return [...this.products];
    return this.products.filter(p => p.category === category);
  },

  getProduct(id) {
    return this.products.find(p => p.id === id);
  },

  addProduct(product) {
    product.id = product.category === 'promotions' ? 'p' + Date.now() : 'n' + Date.now();
    this.products.push(product);
    this.saveProducts();
    return product;
  },

  updateProduct(id, data) {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = { ...this.products[index], ...data };
      this.saveProducts();
      return this.products[index];
    }
    return null;
  },

  deleteProduct(id) {
    this.products = this.products.filter(p => p.id !== id);
    this.saveProducts();
  },

  searchProducts(query) {
    const q = query.toLowerCase();
    return this.products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.nameEn.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.descriptionEn.toLowerCase().includes(q)
    );
  },

  filterProducts({ category, minPrice, maxPrice, size, color, search }) {
    let results = this.getProducts(category);

    if (search) {
      results = results.filter(p => this.searchProducts(search).includes(p));
    }
    if (minPrice !== undefined && minPrice !== null) {
      results = results.filter(p => p.price >= minPrice);
    }
    if (maxPrice !== undefined && maxPrice !== null) {
      results = results.filter(p => p.price <= maxPrice);
    }
    if (size) {
      results = results.filter(p => p.sizes.includes(size));
    }
    if (color) {
      results = results.filter(p => p.colors.includes(color));
    }

    return results;
  },

  // ========== CART ==========
  loadCart() {
    const stored = localStorage.getItem('sunsmile_cart');
    this.cart = stored ? JSON.parse(stored) : [];
  },

  saveCart() {
    localStorage.setItem('sunsmile_cart', JSON.stringify(this.cart));
    this.updateCartCount();
  },

  addToCart(productId, quantity = 1, size = null, color = null) {
    const product = this.getProduct(productId);
    if (!product) return false;

    const existing = this.cart.find(item =>
      item.productId === productId && item.size === size && item.color === color
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      this.cart.push({
        id: Date.now().toString(),
        productId,
        name: product.name,
        price: product.price,
        image: product.images[0],
        quantity,
        size,
        color
      });
    }

    this.saveCart();
    return true;
  },

  removeFromCart(itemId) {
    this.cart = this.cart.filter(item => item.id !== itemId);
    this.saveCart();
  },

  updateCartQuantity(itemId, quantity) {
    const item = this.cart.find(i => i.id === itemId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(itemId);
      } else {
        item.quantity = quantity;
        this.saveCart();
      }
    }
  },

  clearCart() {
    this.cart = [];
    this.saveCart();
  },

  getCartTotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  },

  updateCartCount() {
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = this.getCartCount();
    });
  },

  // ========== ORDERS ==========
  loadOrders() {
    const stored = localStorage.getItem('sunsmile_orders');
    this.orders = stored ? JSON.parse(stored) : [];
  },

  saveOrders() {
    localStorage.setItem('sunsmile_orders', JSON.stringify(this.orders));
  },

  placeOrder(orderData) {
    const order = {
      id: 'ORD-' + Date.now(),
      date: new Date().toISOString(),
      items: [...this.cart],
      total: this.getCartTotal(),
      status: 'جديد',
      ...orderData
    };
    this.orders.unshift(order);
    this.saveOrders();
    this.clearCart();
    return order;
  },

  updateOrderStatus(orderId, status) {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      this.saveOrders();
    }
  }
};

// Init on load
StoreData.init();
