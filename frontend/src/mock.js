// Mock data for Instacart clone

export const categories = [
  { id: 'produce', name: 'Fresh Produce', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80' },
  { id: 'dairy', name: 'Dairy & Eggs', img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80' },
  { id: 'meat', name: 'Meat & Seafood', img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&q=80' },
  { id: 'bakery', name: 'Bakery', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80' },
  { id: 'frozen', name: 'Frozen', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80' },
  { id: 'beverages', name: 'Beverages', img: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400&q=80' },
  { id: 'snacks', name: 'Snacks', img: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80' },
  { id: 'pantry', name: 'Pantry', img: 'https://images.unsplash.com/photo-1584473457409-ce95a9c00ec2?w=400&q=80' },
  { id: 'household', name: 'Household', img: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&q=80' },
  { id: 'personal', name: 'Personal Care', img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80' },
];

export const stores = [
  {
    id: 'costco',
    name: 'Costco',
    logo: 'https://logos-world.net/wp-content/uploads/2020/11/Costco-Logo.png',
    color: '#005DAA',
    deliveryTime: '60 min',
    deliveryFee: 0,
    minOrder: 35,
    rating: 4.8,
    reviews: '12k',
    tags: ['Wholesale', 'Bulk'],
    badge: 'In-store prices',
  },
  {
    id: 'safeway',
    name: 'Safeway',
    logo: 'https://logos-world.net/wp-content/uploads/2021/02/Safeway-Logo.png',
    color: '#E30613',
    deliveryTime: '45 min',
    deliveryFee: 3.99,
    minOrder: 10,
    rating: 4.7,
    reviews: '8.5k',
    tags: ['Grocery', 'Pharmacy'],
    badge: 'Delivery by 2pm',
  },
  {
    id: 'wholefoods',
    name: 'Whole Foods Market',
    logo: 'https://1000logos.net/wp-content/uploads/2020/04/Logo-Whole-Foods-Market.png',
    color: '#00674b',
    deliveryTime: '30 min',
    deliveryFee: 0,
    minOrder: 35,
    rating: 4.9,
    reviews: '20k',
    tags: ['Organic', 'Premium'],
    badge: 'Prime members save',
  },
  {
    id: 'aldi',
    name: 'ALDI',
    logo: 'https://logos-world.net/wp-content/uploads/2020/11/Aldi-Logo.png',
    color: '#00549F',
    deliveryTime: '45 min',
    deliveryFee: 3.99,
    minOrder: 10,
    rating: 4.6,
    reviews: '5.2k',
    tags: ['Value', 'Grocery'],
    badge: 'Lower prices',
  },
  {
    id: 'sprouts',
    name: 'Sprouts Farmers Market',
    logo: 'https://1000logos.net/wp-content/uploads/2020/09/Sprouts-Farmers-Market-Logo.png',
    color: '#5BB335',
    deliveryTime: '50 min',
    deliveryFee: 3.99,
    minOrder: 10,
    rating: 4.7,
    reviews: '3.8k',
    tags: ['Organic', 'Natural'],
    badge: 'Fresh & local',
  },
  {
    id: 'wegmans',
    name: 'Wegmans',
    logo: 'https://logos-world.net/wp-content/uploads/2022/02/Wegmans-Logo.png',
    color: '#A50034',
    deliveryTime: '40 min',
    deliveryFee: 3.99,
    minOrder: 10,
    rating: 4.9,
    reviews: '6.1k',
    tags: ['Grocery', 'Prepared'],
    badge: 'Pickup available',
  },
  {
    id: 'cvs',
    name: 'CVS Pharmacy',
    logo: 'https://logos-world.net/wp-content/uploads/2020/11/CVS-Logo.png',
    color: '#CC0000',
    deliveryTime: '45 min',
    deliveryFee: 3.99,
    minOrder: 10,
    rating: 4.5,
    reviews: '4.4k',
    tags: ['Pharmacy', 'Convenience'],
    badge: 'Health & wellness',
  },
  {
    id: 'target',
    name: 'Target',
    logo: 'https://logos-world.net/wp-content/uploads/2020/05/Target-Logo.png',
    color: '#CC0000',
    deliveryTime: '60 min',
    deliveryFee: 3.99,
    minOrder: 10,
    rating: 4.8,
    reviews: '15k',
    tags: ['Everything', 'Household'],
    badge: 'Same-day delivery',
  },
  {
    id: 'kroger',
    name: 'Kroger',
    logo: 'https://1000logos.net/wp-content/uploads/2017/05/Kroger-Logo.png',
    color: '#0C4DA2',
    deliveryTime: '45 min',
    deliveryFee: 3.99,
    minOrder: 10,
    rating: 4.6,
    reviews: '9.3k',
    tags: ['Grocery', 'Deli'],
    badge: 'Weekly deals',
  },
  {
    id: 'petco',
    name: 'Petco',
    logo: 'https://1000logos.net/wp-content/uploads/2020/04/Petco-Logo.png',
    color: '#0064B0',
    deliveryTime: '60 min',
    deliveryFee: 3.99,
    minOrder: 10,
    rating: 4.7,
    reviews: '2.6k',
    tags: ['Pet', 'Supplies'],
    badge: 'Pet care',
  },
];

export const products = [
  // Produce
  { id: 'p1', storeId: 'wholefoods', categoryId: 'produce', name: 'Organic Bananas', price: 0.79, unit: 'per lb', img: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=400', oldPrice: null, badge: 'Organic' },
  { id: 'p2', storeId: 'wholefoods', categoryId: 'produce', name: 'Avocado Hass', price: 1.99, unit: 'each', img: 'https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?w=400', oldPrice: 2.49 },
  { id: 'p3', storeId: 'wholefoods', categoryId: 'produce', name: 'Strawberries', price: 4.99, unit: '1 lb', img: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400', oldPrice: null, badge: 'Organic' },
  { id: 'p4', storeId: 'wholefoods', categoryId: 'produce', name: 'Baby Spinach', price: 3.49, unit: '5 oz', img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400' },
  { id: 'p5', storeId: 'wholefoods', categoryId: 'produce', name: 'Red Apples', price: 1.49, unit: 'per lb', img: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400' },
  { id: 'p6', storeId: 'wholefoods', categoryId: 'produce', name: 'Bell Peppers Mix', price: 4.99, unit: '3 ct', img: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400', oldPrice: 5.99 },
  { id: 'p7', storeId: 'wholefoods', categoryId: 'produce', name: 'Broccoli Crowns', price: 2.49, unit: 'per lb', img: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400' },
  { id: 'p8', storeId: 'wholefoods', categoryId: 'produce', name: 'Roma Tomatoes', price: 1.99, unit: 'per lb', img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400' },

  // Dairy
  { id: 'p9', storeId: 'wholefoods', categoryId: 'dairy', name: 'Organic Whole Milk', price: 4.99, unit: '1 gal', img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400', badge: 'Organic' },
  { id: 'p10', storeId: 'wholefoods', categoryId: 'dairy', name: 'Free-Range Eggs', price: 5.49, unit: '12 ct', img: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400' },
  { id: 'p11', storeId: 'wholefoods', categoryId: 'dairy', name: 'Greek Yogurt', price: 1.29, unit: '5.3 oz', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400', oldPrice: 1.79 },
  { id: 'p12', storeId: 'wholefoods', categoryId: 'dairy', name: 'Sharp Cheddar Cheese', price: 6.99, unit: '8 oz', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400' },
  { id: 'p13', storeId: 'wholefoods', categoryId: 'dairy', name: 'Butter Unsalted', price: 5.99, unit: '16 oz', img: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400' },

  // Meat
  { id: 'p14', storeId: 'wholefoods', categoryId: 'meat', name: 'Boneless Chicken Breast', price: 9.99, unit: 'per lb', img: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400' },
  { id: 'p15', storeId: 'wholefoods', categoryId: 'meat', name: 'Ground Beef 85/15', price: 7.49, unit: 'per lb', img: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=400', oldPrice: 8.99 },
  { id: 'p16', storeId: 'wholefoods', categoryId: 'meat', name: 'Atlantic Salmon Fillet', price: 14.99, unit: 'per lb', img: 'https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=400' },
  { id: 'p17', storeId: 'wholefoods', categoryId: 'meat', name: 'Bacon Thick Cut', price: 8.99, unit: '12 oz', img: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?w=400' },

  // Bakery
  { id: 'p18', storeId: 'wholefoods', categoryId: 'bakery', name: 'Sourdough Loaf', price: 4.99, unit: '24 oz', img: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=400' },
  { id: 'p19', storeId: 'wholefoods', categoryId: 'bakery', name: 'Croissants', price: 6.99, unit: '6 ct', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400' },
  { id: 'p20', storeId: 'wholefoods', categoryId: 'bakery', name: 'Bagels Everything', price: 4.49, unit: '6 ct', img: 'https://images.unsplash.com/photo-1585445490387-f47934b73b54?w=400' },

  // Beverages
  { id: 'p21', storeId: 'wholefoods', categoryId: 'beverages', name: 'Sparkling Water Lime', price: 4.99, unit: '8 pk', img: 'https://images.unsplash.com/photo-1605712916066-94ba2b8a96d5?w=400' },
  { id: 'p22', storeId: 'wholefoods', categoryId: 'beverages', name: 'Cold Brew Coffee', price: 5.49, unit: '32 oz', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400' },
  { id: 'p23', storeId: 'wholefoods', categoryId: 'beverages', name: 'Orange Juice', price: 5.99, unit: '52 oz', img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400' },
  { id: 'p24', storeId: 'wholefoods', categoryId: 'beverages', name: 'Almond Milk Unsweetened', price: 3.99, unit: '64 oz', img: 'https://images.unsplash.com/photo-1626078436759-fbe8c3a3a921?w=400' },

  // Snacks
  { id: 'p25', storeId: 'wholefoods', categoryId: 'snacks', name: 'Tortilla Chips', price: 3.99, unit: '12 oz', img: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400' },
  { id: 'p26', storeId: 'wholefoods', categoryId: 'snacks', name: 'Roasted Almonds', price: 8.99, unit: '16 oz', img: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400' },
  { id: 'p27', storeId: 'wholefoods', categoryId: 'snacks', name: 'Dark Chocolate Bar', price: 3.49, unit: '3.5 oz', img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400' },
  { id: 'p28', storeId: 'wholefoods', categoryId: 'snacks', name: 'Popcorn Sea Salt', price: 4.49, unit: '5 oz', img: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400' },

  // Pantry
  { id: 'p29', storeId: 'wholefoods', categoryId: 'pantry', name: 'Olive Oil Extra Virgin', price: 12.99, unit: '500 ml', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400' },
  { id: 'p30', storeId: 'wholefoods', categoryId: 'pantry', name: 'Pasta Spaghetti', price: 2.49, unit: '16 oz', img: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400' },
  { id: 'p31', storeId: 'wholefoods', categoryId: 'pantry', name: 'Jasmine Rice', price: 7.99, unit: '5 lb', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400' },
  { id: 'p32', storeId: 'wholefoods', categoryId: 'pantry', name: 'Tomato Sauce', price: 2.99, unit: '24 oz', img: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400' },
];

// Replicate products for all stores by mapping with slight price differences
export const allStoreProducts = (() => {
  const out = [];
  stores.forEach((s) => {
    products.forEach((p) => {
      const variance = ((s.id.charCodeAt(0) % 5) - 2) * 0.1;
      out.push({ ...p, id: `${s.id}-${p.id}`, storeId: s.id, price: Math.max(0.49, +(p.price + variance).toFixed(2)) });
    });
  });
  return out;
})();

export const getStoreProducts = (storeId) => allStoreProducts.filter((p) => p.storeId === storeId);
export const getStoreById = (id) => stores.find((s) => s.id === id);
export const getCategoryById = (id) => categories.find((c) => c.id === id);

export const heroBadges = [
  { icon: 'Truck', text: 'Delivery in as fast as 1 hour' },
  { icon: 'BadgePercent', text: '$0 delivery fees with Instacart+' },
  { icon: 'ShieldCheck', text: 'Quality guarantee' },
];

export const popularStoresOrder = ['costco', 'safeway', 'wholefoods', 'aldi', 'sprouts', 'wegmans', 'cvs', 'target', 'kroger', 'petco'];
