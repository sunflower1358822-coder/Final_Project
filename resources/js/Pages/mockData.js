export const MOCK_CATEGORIES = [
  { id: 1, name: "Electronics", slug: "electronics", image: "elec.png", status: 1 },
  { id: 2, name: "Fashion", slug: "fashion", image: "fashion.png", status: 1 },
  { id: 3, name: "Home & Living", slug: "home-living", image: "home.png", status: 1 },
  { id: 4, name: "Beauty", slug: "beauty", image: "beauty.png", status: 1 },
  { id: 5, name: "Sports", slug: "sports", image: "sports.png", status: 1 },
  { id: 6, name: "Books", slug: "books", image: "books.png", status: 1 },
];

const img = (name) => JSON.stringify([name]);

export const MOCK_PRODUCTS = [
  { id: 101, name: "Wireless Headphones", slug: "wireless-headphones", price: 59.99, sale_price: 49.99, status: 1, tag: "Hot", weight: "0.5kg", image: img("product-img-11.jpg"), category: { id: 1, name: "Electronics", slug: "electronics" }, category_id: 1, categoryName: "Electronics", updated_at: "2026-10-28T14:20:00Z", created_at: "2026-10-20T10:00:00Z" },
  { id: 102, name: "Cotton T-Shirt", slug: "cotton-t-shirt", price: 19.5, sale_price: 15.0, status: 1, tag: "Sale", weight: "0.2kg", image: img("product-img-12.jpg"), category: { id: 2, name: "Fashion", slug: "fashion" }, category_id: 2, categoryName: "Fashion", updated_at: "2026-10-25T09:15:00Z", created_at: "2026-10-18T09:00:00Z" },
  { id: 103, name: "Ceramic Mug Set", slug: "ceramic-mug-set", price: 24.0, sale_price: null, status: 1, tag: "", weight: "1.0kg", image: img("product-img-13.jpg"), category: { id: 3, name: "Home & Living", slug: "home-living" }, category_id: 3, categoryName: "Home & Living", updated_at: "2026-10-20T11:30:00Z", created_at: "2026-10-12T11:00:00Z" },
  { id: 104, name: "Vitamin C Serum", slug: "vitamin-c-serum", price: 32.75, sale_price: 28.0, status: 1, tag: "Hot", weight: "0.1kg", image: img("product-img-17350078130.jpg"), category: { id: 4, name: "Beauty", slug: "beauty" }, category_id: 4, categoryName: "Beauty", updated_at: "2026-10-18T16:45:00Z", created_at: "2026-10-10T08:00:00Z" },
  { id: 105, name: "Yoga Mat", slug: "yoga-mat", price: 35.0, sale_price: null, status: 1, tag: "", weight: "0.8kg", image: img("left-img.jpg"), category: { id: 5, name: "Sports", slug: "sports" }, category_id: 5, categoryName: "Sports", updated_at: "2026-10-15T10:00:00Z", created_at: "2026-10-08T10:00:00Z" },
  { id: 106, name: "JavaScript Guide", slug: "javascript-guide", price: 45.0, sale_price: 39.0, status: 0, tag: "Sale", weight: "0.6kg", image: img("product-img-11.jpg"), category: { id: 6, name: "Books", slug: "books" }, category_id: 6, categoryName: "Books", updated_at: "2026-10-10T08:10:00Z", created_at: "2026-10-02T08:00:00Z" },
];

export const MOCK_ORDERS = [
  { id: 5001, created_at: "2026-10-28T10:00:00Z", payment_method: "cash", payment_status: "paid", order_status: "delivered", total: 124.99, user: { id: 1, firstName: "Aung", lastName: "Aung", email: "aung@example.com" }, invoice_orders: [{ product: MOCK_PRODUCTS[0] }, { product: MOCK_PRODUCTS[1] }] },
  { id: 5002, created_at: "2026-10-27T15:30:00Z", payment_method: "card", payment_status: "pending", order_status: "processing", total: 87.5, user: { id: 2, firstName: "Mya", lastName: "Thanda", email: "mya@example.com" }, invoice_orders: [{ product: MOCK_PRODUCTS[2] }] },
  { id: 5003, created_at: "2026-10-25T09:15:00Z", payment_method: "cash", payment_status: "paid", order_status: "shipped", total: 200.0, user: { id: 3, firstName: "Khin", lastName: "Win", email: "khin@example.com" }, invoice_orders: [{ product: MOCK_PRODUCTS[3] }, { product: MOCK_PRODUCTS[4] }, { product: MOCK_PRODUCTS[0] }] },
  { id: 5004, created_at: "2026-10-22T14:00:00Z", payment_method: "card", payment_status: "failed", order_status: "canceled", total: 45.0, user: { id: 4, firstName: "Zaw", lastName: "Myo", email: "zaw@example.com" }, invoice_orders: [{ product: MOCK_PRODUCTS[1] }] },
  { id: 5005, created_at: "2026-10-20T11:30:00Z", payment_method: "cash", payment_status: "paid", order_status: "delivered", total: 159.99, user: { id: 5, firstName: "Htay", lastName: "Htay", email: "htay@example.com" }, invoice_orders: [{ product: MOCK_PRODUCTS[4] }] },
];

export const MOCK_CUSTOMERS = [
  { id: 1, firstName: "Aung", lastName: "Aung", email: "aung@example.com", phone: "09-111111111", lastPurchase: "2026-10-28T10:00:00Z", invoices_sum_total: 320.5, created_at: "2025-01-10T00:00:00Z", updated_at: "2026-10-28T10:00:00Z" },
  { id: 2, firstName: "Mya", lastName: "Thanda", email: "mya@example.com", phone: "09-222222222", lastPurchase: "2026-10-27T15:30:00Z", invoices_sum_total: 87.5, created_at: "2025-03-12T00:00:00Z", updated_at: "2026-10-27T15:30:00Z" },
  { id: 3, firstName: "Khin", lastName: "Win", email: "khin@example.com", phone: "09-333333333", lastPurchase: "2026-10-25T09:15:00Z", invoices_sum_total: 540.0, created_at: "2025-05-20T00:00:00Z", updated_at: "2026-10-25T09:15:00Z" },
  { id: 4, firstName: "Zaw", lastName: "Myo", email: "zaw@example.com", phone: "09-444444444", lastPurchase: null, invoices_sum_total: null, created_at: "2026-02-01T00:00:00Z", updated_at: "2026-02-01T00:00:00Z" },
];

export const MOCK_STATS = { earnings: 567.48, orders: 124, customers: 38, products: 42 };
export const MOCK_RECENT_ORDERS = MOCK_ORDERS.slice(0, 5);

export const MOCK_USER = { id: 1, firstName: "Aung", lastName: "Aung", email: "aung@example.com", phone: "09-123456789" };
export const MOCK_HOME_ADDRESS = { id: 1, address_type: "home", is_default: true, address: "No. 123, Main Road", district: "Insein", city: "Yangon", country: "Myanmar" };
export const MOCK_OFFICE_ADDRESS = { id: 2, address_type: "office", is_default: false, address: "No. 456, Office Road", district: "Bahan", city: "Yangon", country: "Myanmar" };

export const MOCK_WISHLIST = [
  { id: 1, product: MOCK_PRODUCTS[0] },
  { id: 2, product: { ...MOCK_PRODUCTS[1], status: 0 } },
];

export const paginate = (items) => ({
  data: items,
  from: items.length ? 1 : 0,
  to: items.length,
  total: items.length,
  links: [],
});
