require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

let products = [
  {
    id: "iphone-16-pro-max",
    name: "آیفون ۱۶ پرو مکس",
    category: "iPhone",
    basePrice: 98500000,
    discountPrice: 94000000,
    stock: 14,
    currency: "IRR_TOMAN",
  },
  {
    id: "macbook-pro-14-m4",
    name: "مک‌بوک پرو ۱۴ اینچ M4",
    category: "Mac",
    basePrice: 132000000,
    discountPrice: 127500000,
    stock: 9,
    currency: "IRR_TOMAN",
  },
];

const coupons = {
  APPLE1405: { code: "APPLE1405", percent: 10 },
};

const orders = [];
const allowedStatuses = [
  "در انتظار پرداخت",
  "پرداخت‌شده",
  "در حال آماده‌سازی",
  "ارسال‌شده",
  "تحویل‌شده",
  "لغوشده",
];

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timezone: process.env.TZ || "Asia/Tehran",
    paymentMode: process.env.PAYMENT_MODE || "SANDBOX",
  });
});

app.get("/api/products", (req, res) => {
  const { category, q } = req.query;
  let list = [...products];
  if (category && category !== "همه") {
    list = list.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
  }
  if (q) {
    const term = String(q).toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(term));
  }
  res.json({ products: list });
});

app.post("/api/products", (req, res) => {
  const { name, category, basePrice, discountPrice = null, stock = 10 } = req.body;
  if (!name || !category || !Number(basePrice)) {
    return res.status(400).json({ error: "نام، دسته‌بندی و قیمت معتبر الزامی است." });
  }
  const newProduct = {
    id: `prod-${Date.now()}`,
    name: String(name).trim(),
    category: String(category).trim(),
    basePrice: Number(basePrice),
    discountPrice: discountPrice ? Number(discountPrice) : null,
    stock: Math.max(0, Number(stock) || 0),
    currency: "IRR_TOMAN",
  };
  products.unshift(newProduct);
  res.status(201).json({ product: newProduct });
});

app.patch("/api/products/:id/stock", (req, res) => {
  const prod = products.find((p) => p.id === req.params.id);
  if (!prod) return res.status(404).json({ error: "محصول پیدا نشد." });
  const nextStock = Number(req.body.stock);
  if (Number.isNaN(nextStock) || nextStock < 0) {
    return res.status(400).json({ error: "موجودی نامعتبر است." });
  }
  prod.stock = Math.floor(nextStock);
  res.json({ product: prod });
});

app.post("/api/coupons/validate", (req, res) => {
  const code = String(req.body.code || "").trim().toUpperCase();
  const coupon = coupons[code];
  if (!coupon) {
    return res.status(404).json({ valid: false, message: "کد تخفیف معتبر نیست." });
  }
  res.json({ valid: true, coupon });
});

app.post("/api/orders/sandbox-checkout", (req, res) => {
  const { customerName, phone, address, items = [], couponCode, outcome = "success" } = req.body;
  if (!customerName || !phone || !address || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "اطلاعات مشتری و اقلام سفارش ناقص است." });
  }

  let subtotal = 0;
  for (const item of items) {
    const prod = products.find((p) => p.id === item.productId);
    const qty = Math.max(1, Number(item.qty) || 1);
    const unitPrice = prod ? prod.discountPrice || prod.basePrice : Number(item.unitPrice) || 0;
    subtotal += unitPrice * qty;
  }

  let discount = 0;
  if (couponCode && coupons[String(couponCode).toUpperCase()]) {
    discount = Math.round((subtotal * coupons[String(couponCode).toUpperCase()].percent) / 100);
  }

  const shipping = subtotal >= 20000000 ? 0 : 350000;
  const finalTotal = Math.max(0, subtotal - discount + shipping);

  const order = {
    id: `ORD-1405-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
    customerName,
    phone,
    address,
    subtotal,
    discount,
    shipping,
    finalTotal,
    paymentGateway: "SANDBOX",
    paymentStatus: outcome === "success" ? "PAID_SANDBOX" : "FAILED_SANDBOX",
    orderStatus: outcome === "success" ? "پرداخت‌شده" : "لغوشده",
  };

  if (outcome === "success") {
    for (const item of items) {
      const prod = products.find((p) => p.id === item.productId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - (Number(item.qty) || 1));
      }
    }
    orders.unshift(order);
  }

  res.status(201).json({ order });
});

app.patch("/api/orders/:id/status", (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "سفارش پیدا نشد." });
  const { status } = req.body;
  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: "وضعیت سفارش نامعتبر است." });
  }
  order.orderStatus = status;
  res.json({ order });
});

app.get("/api/orders", (req, res) => {
  res.json({ orders });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
