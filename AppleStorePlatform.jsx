import React, { useState, useMemo, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  Star,
  Heart,
  SlidersHorizontal,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Package,
  Plus,
  Minus,
  Trash2,
  LayoutDashboard,
  Sparkles,
  Scale,
  ZoomIn,
} from "lucide-react";

const INITIAL_PRODUCTS = [
  {
    id: "iphone-16-pro-max",
    name: "آیفون ۱۶ پرو مکس",
    subtitle: "طراحی تیتانیومی Grade 5 با دکمه کنترل دوربین",
    category: "iPhone",
    subCategory: "Pro",
    isNew: true,
    isBestSeller: true,
    basePrice: 98500000,
    discountPrice: 94000000,
    stock: 14,
    rating: 4.9,
    reviewsCount: 128,
    badge: "اطلاعات آزمایشی",
    colors: [
      { name: "تیتانیوم صحرایی", hex: "#C2A382", priceDelta: 0 },
      { name: "تیتانیوم طبیعی", hex: "#8E8D8A", priceDelta: 0 },
      { name: "تیتانیوم سفید", hex: "#F2F1ED", priceDelta: 0 },
      { name: "تیتانیوم مشکی", hex: "#232324", priceDelta: 0 },
    ],
    storages: [
      { label: "۲۵۶ گیگابایت", priceDelta: 0 },
      { label: "۵۱۲ گیگابایت", priceDelta: 14500000 },
      { label: "۱ ترابایت", priceDelta: 29000000 },
    ],
    specs: {
      processor: "تراشه A18 Pro با معماری ۳ نانومتر",
      display: "نمایشگر ۶.۹ اینچی Super Retina XDR با ProMotion",
      camera: "سیستم دوربین حرفه‌ای ۴۸ مگاپیکسلی Fusion با زوم اپتیکال ۵ برابری",
      battery: "تا ۳۳ ساعت پخش مداوم ویدیو",
      material: "فریم تیتانیوم با پشت شیشه‌ای مات بافت‌دار",
    },
    description:
      "آیفون ۱۶ پرو مکس بزرگ‌ترین نمایشگر تاریخ آیفون را در بدنه‌ای سبک و مقاوم از تیتانیوم درجه ۵ ارائه می‌دهد و برای عکاسی، فیلم‌برداری حرفه‌ای و اجرای بازی‌های سنگین طراحی شده است.",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1592286927505-1def25115558?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "iphone-16",
    name: "آیفون ۱۶",
    subtitle: "قدرتمند، رنگارنگ و مجهز به دکمه اکشن",
    category: "iPhone",
    subCategory: "استاندارد",
    isNew: true,
    isBestSeller: true,
    basePrice: 64500000,
    discountPrice: null,
    stock: 25,
    rating: 4.8,
    reviewsCount: 94,
    badge: "اطلاعات آزمایشی",
    colors: [
      { name: "آبی اولترامارین", hex: "#4A77E5", priceDelta: 0 },
      { name: "سبز آبی", hex: "#2E8B8B", priceDelta: 0 },
      { name: "صورتی", hex: "#F2A2C0", priceDelta: 0 },
      { name: "مشکی", hex: "#1D1D1F", priceDelta: 0 },
    ],
    storages: [
      { label: "۱۲۸ گیگابایت", priceDelta: 0 },
      { label: "۲۵۶ گیگابایت", priceDelta: 8500000 },
      { label: "۵۱۲ گیگابایت", priceDelta: 19000000 },
    ],
    specs: {
      processor: "تراشه A18 نسل جدید",
      display: "نمایشگر ۶.۱ اینچی Super Retina XDR OLED",
      camera: "دوربین دوگانه ۴۸ مگاپیکسلی با ماکرو و اولتراواید",
      battery: "تا ۲۲ ساعت پخش ویدیو و شارژ سریع MagSafe",
      material: "آلومینیوم بازیافتی هوافضایی و سرامیک شیلد",
    },
    description:
      "آیفون ۱۶ با تراشه A18، دکمه اکشن قابل شخصی‌سازی و دوربین ۴۸ مگاپیکسلی، تجربه‌ای سریع، روان و هوشمند برای استفاده روزمره و ثبت لحظات خاص فراهم می‌کند.",
    image:
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "macbook-pro-14-m4",
    name: "مک‌بوک پرو ۱۴ اینچ M4",
    subtitle: "شتاب خیره‌کننده برای حرفه‌ای‌ها و توسعه‌دهندگان",
    category: "Mac",
    subCategory: "MacBook Pro",
    isNew: true,
    isBestSeller: true,
    basePrice: 132000000,
    discountPrice: 127500000,
    stock: 9,
    rating: 4.9,
    reviewsCount: 76,
    badge: "اطلاعات آزمایشی",
    colors: [
      { name: "مشکی فضایی", hex: "#27272A", priceDelta: 0 },
      { name: "نقره‌ای", hex: "#E4E4E7", priceDelta: 0 },
    ],
    storages: [
      { label: "۵۱۲ گیگابایت SSD / ۱۶GB RAM", priceDelta: 0 },
      { label: "۱ ترابایت SSD / ۲۴GB RAM", priceDelta: 24000000 },
    ],
    specs: {
      processor: "تراشه Apple M4 با ۱۰ هسته CPU و ۱۰ هسته GPU",
      display: "نمایشگر ۱۴.۲ اینچی Liquid Retina XDR با روشنایی ۱۰۰۰ نیت",
      camera: "دوربین ۱۲ مگاپیکسلی Center Stage",
      battery: "تا ۲۴ ساعت شارژدهی بی‌نظیر",
      material: "بدنه یکپارچه آلومینیومی با ۳ پورت Thunderbolt 4 و HDMI",
    },
    description:
      "مک‌بوک پرو ۱۴ اینچ مجهز به تراشه M4، عملکردی فوق‌العاده در کامپایل کد، تدوین ویدیوهای 4K/8K و گردش‌های کاری سنگین ارائه می‌دهد.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "ipad-pro-m4",
    name: "آیپد پرو ۱۳ اینچ M4",
    subtitle: "باریک‌ترین محصول تاریخ با نمایشگر Ultra Retina XDR",
    category: "iPad",
    subCategory: "iPad Pro",
    isNew: true,
    isBestSeller: false,
    basePrice: 92000000,
    discountPrice: null,
    stock: 11,
    rating: 4.9,
    reviewsCount: 52,
    badge: "اطلاعات آزمایشی",
    colors: [
      { name: "مشکی فضایی", hex: "#27272A", priceDelta: 0 },
      { name: "نقره‌ای", hex: "#E4E4E7", priceDelta: 0 },
    ],
    storages: [
      { label: "۲۵۶ گیگابایت Wi-Fi", priceDelta: 0 },
      { label: "۵۱۲ گیگابایت Wi-Fi", priceDelta: 15000000 },
    ],
    specs: {
      processor: "تراشه Apple M4 با موتور عصبی پیشرفته",
      display: "نمایشگر Tandem OLED Ultra Retina XDR با نرخ نوسازی ۱۲۰ هرتز",
      camera: "دوربین ۱۲ مگاپیکسلی افقی و اسکنر LiDAR",
      battery: "تا ۱۰ ساعت کاربری ترکیبی در تمام روز",
      material: "ضخامت تنها ۵.۱ میلی‌متر با بدنه آلومینیومی سبک",
    },
    description:
      "آیپد پرو M4 ترکیبی بی‌نظیر از قابل حمل بودن، نمایشگر خیره‌کننده Tandem OLED و قدرت پردازشی سطح دسکتاپ را برای طراحان و تولیدکنندگان محتوا فراهم می‌کند.",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "apple-watch-ultra-2",
    name: "اپل واچ اولترا ۲",
    subtitle: "مقاوم‌ترین و دقیق‌ترین ساعت هوشمند برای ماجراجویی",
    category: "Watch",
    subCategory: "Apple Watch Ultra",
    isNew: false,
    isBestSeller: true,
    basePrice: 54000000,
    discountPrice: 51500000,
    stock: 7,
    rating: 4.8,
    reviewsCount: 63,
    badge: "اطلاعات آزمایشی",
    colors: [
      { name: "تیتانیوم مشکی", hex: "#1F2024", priceDelta: 0 },
      { name: "تیتانیوم طبیعی با بند Alpine", hex: "#9CA3AF", priceDelta: 0 },
    ],
    storages: [{ label: "۴۹ میلی‌متر GPS + Cellular", priceDelta: 0 }],
    specs: {
      processor: "تراشه S9 SiP با ژست دو ضربه (Double Tap)",
      display: "نمایشگر یاقوتی همیشه روشن با روشنایی ۳۰۰۰ نیت",
      camera: "سنجش عمق آب، دما و GPS دوفرکانسه دقیق",
      battery: "تا ۷۲ ساعت شارژدهی در حالت کم‌مصرف",
      material: "قاب ۴۹ میلی‌متری تیتانیوم مقاوم در برابر آب تا ۱۰۰ متر",
    },
    description:
      "اپل واچ اولترا ۲ با بدنه تیتانیومی، روشنایی ۳۰۰۰ نیت و باتری چندروزه برای ورزش‌های حرفه‌ای، کوهنوردی و پایش دقیق سلامت ساخته شده است.",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "airpods-pro-2",
    name: "ایرپاد پرو ۲ (USB-C)",
    subtitle: "حذف نویز فعال تا ۲ برابر مؤثرتر و صدای فضایی تطبیقی",
    category: "AirPods",
    subCategory: "AirPods Pro",
    isNew: false,
    isBestSeller: true,
    basePrice: 16800000,
    discountPrice: 15900000,
    stock: 32,
    rating: 4.9,
    reviewsCount: 185,
    badge: "اطلاعات آزمایشی",
    colors: [{ name: "سفید براق", hex: "#F9FAFB", priceDelta: 0 }],
    storages: [{ label: "کیس شارژ MagSafe (USB-C)", priceDelta: 0 }],
    specs: {
      processor: "تراشه صوتی H2 اختصاصی",
      display: "کنترل لمسی دقیق روی ساقه برای صدا و پخش",
      camera: "حالت شفافیت تطبیقی (Adaptive Transparency)",
      battery: "تا ۶ ساعت با حذف نویز و ۳۰ ساعت با کیس",
      material: "مقاوم در برابر گردوغبار، عرق و آب با استاندارد IP54",
    },
    description:
      "ایرپاد پرو ۲ با تراشه H2، حذف نویز فعال پیشرفته و کیس مجهز به درگاه USB-C و اسپیکر پیدا کردن، تجربه‌ای شفاف و فراگیر از شنیدن موسیقی و مکالمه ارائه می‌دهد.",
    image:
      "https://images.unsplash.com/photo-1600294093566-c3e6c90f5923?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600294093566-c3e6c90f5923?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "magsafe-charger-25w",
    name: "شارژر مگ‌سیف ۲۵ واتی با کابل ۲ متری",
    subtitle: "شارژ بی‌سیم سریع و مغناطیسی هم‌تراز با بدنه",
    category: "Accessories",
    subCategory: "شارژر",
    isNew: true,
    isBestSeller: false,
    basePrice: 4200000,
    discountPrice: null,
    stock: 40,
    rating: 4.7,
    reviewsCount: 41,
    badge: "اطلاعات آزمایشی",
    colors: [{ name: "سفید / نقره‌ای", hex: "#F3F4F6", priceDelta: 0 }],
    storages: [{ label: "کابل بافته شده ۲ متری USB-C", priceDelta: 0 }],
    specs: {
      processor: "مدیریت هوشمند توان تا ۲۵ وات",
      display: "تراز مغناطیسی دقیق برای آیفون‌های سازگار",
      camera: "پشتیبانی از استاندارد Qi2 و شارژ سریع",
      battery: "شارژ تا ۵۰ درصد آیفون ۱۶ در حدود ۳۰ دقیقه",
      material: "بدنه آلومینیومی و کابل بافته شده بادوام",
    },
    description:
      "شارژر بی‌سیم مگ‌سیف با توان تا ۲۵ وات، اتصال مغناطیسی دقیق و کابل بافته شده ۲ متری برای شارژ سریع و ایمن دستگاه‌های سازگار طراحی شده است.",
    image:
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=1200&q=80",
    ],
  },
];

const CATEGORIES = ["همه", "iPhone", "Mac", "iPad", "Watch", "AirPods", "Accessories"];

const CATEGORY_LABELS = {
  همه: "همه محصولات",
  iPhone: "آیفون (iPhone)",
  Mac: "مک (Mac)",
  iPad: "آیپد (iPad)",
  Watch: "اپل واچ (Watch)",
  AirPods: "ایرپاد (AirPods)",
  Accessories: "لوازم جانبی",
};

const ORDER_STATUSES = [
  "در انتظار پرداخت",
  "پرداخت‌شده",
  "در حال آماده‌سازی",
  "ارسال‌شده",
  "تحویل‌شده",
  "لغوشده",
];

const COUPONS = {
  APPLE1405: { code: "APPLE1405", percent: 10, label: "۱۰٪ تخفیف ویژه جشنواره" },
};

const formatToman = (amount) => {
  if (typeof amount !== "number" || Number.isNaN(amount)) return "۰ تومان";
  return `${amount.toLocaleString("fa-IR")} تومان`;
};

const getEffectivePrice = (product, colorIdx = 0, storageIdx = 0) => {
  const base = product.discountPrice || product.basePrice;
  const cDelta = product.colors?.[colorIdx]?.priceDelta || 0;
  const sDelta = product.storages?.[storageIdx]?.priceDelta || 0;
  return base + cDelta + sDelta;
};

export default function AppleStorePlatform() {
  const [brandName, setBrandName] = useState("اپل‌استور پارسیان");
  const [announcement, setAnnouncement] = useState(
    "ارسال رایگان برای سفارش‌های بالای ۲۰ میلیون تومان • کد تخفیف آزمایشی: APPLE1405 (۱۰٪ تخفیف)"
  );
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState("همه");
  const [view, setView] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(INITIAL_PRODUCTS[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(true);
  const [compareIds, setCompareIds] = useState(["iphone-16-pro-max", "iphone-16"]);
  const [wishlist, setWishlist] = useState(["iphone-16-pro-max"]);

  const [detailColorIdx, setDetailColorIdx] = useState(0);
  const [detailStorageIdx, setDetailStorageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const [cart, setCart] = useState([
    {
      productId: "airpods-pro-2",
      colorIdx: 0,
      storageIdx: 0,
      qty: 1,
    },
  ]);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [customerInfo, setCustomerInfo] = useState({
    name: "سارا کاظمی",
    phone: "09123456789",
    city: "تهران",
    address: "سعادت‌آباد، بلوار دریا، پلاک ۲۴، واحد ۵",
  });

  const [orders, setOrders] = useState([
    {
      id: "ORD-1405-8841",
      date: "۱۴۰۵/۰۹/۲۰",
      items: [{ name: "ایرپاد پرو ۲ (USB-C)", qty: 1, price: 15900000 }],
      total: 15900000,
      status: "تحویل‌شده",
      paymentStatus: "پرداخت آزمایشی موفق",
      customerName: "سارا کاظمی",
    },
  ]);
  const [pendingSandboxOrder, setPendingSandboxOrder] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  const [newProdForm, setNewProdForm] = useState({
    name: "",
    subtitle: "",
    category: "iPhone",
    basePrice: "",
    stock: "10",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
  });

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(""), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const selectedProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) || products[0],
    [products, selectedProductId]
  );

  const navigateToView = (nextView) => {
    setView(nextView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProductDetail = (prod) => {
    setSelectedProductId(prod.id);
    setDetailColorIdx(0);
    setDetailStorageIdx(0);
    setZoomed(false);
    setMobileMenuOpen(false);
    setView("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openCategory = (cat) => {
    setActiveCategory(cat);
    setMobileMenuOpen(false);
    setView(cat === "همه" ? "home" : "category");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product, colorIdx = 0, storageIdx = 0, qty = 1) => {
    if (product.stock <= 0) {
      showToast("این محصول در حال حاضر ناموجود است.");
      return;
    }
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.colorIdx === colorIdx &&
          item.storageIdx === storageIdx
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          qty: Math.min(product.stock, updated[existingIdx].qty + qty),
        };
        return updated;
      }
      return [...prev, { productId: product.id, colorIdx, storageIdx, qty }];
    });
    showToast(`«${product.name}» به سبد خرید اضافه شد.`);
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((item, idx) => {
          if (idx !== index) return item;
          const prod = products.find((p) => p.id === item.productId);
          const maxStock = prod ? prod.stock : 99;
          const nextQty = Math.min(maxStock, item.qty + delta);
          return nextQty > 0 ? { ...item, qty: nextQty } : null;
        })
        .filter(Boolean)
    );
  };

  const removeCartItem = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    showToast("وضعیت علاقه‌مندی‌ها به‌روزرسانی شد.");
  };

  const toggleCompare = (productId) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        showToast("حداکثر ۳ محصول را می‌توانید هم‌زمان مقایسه کنید.");
        return prev;
      }
      return [...prev, productId];
    });
  };

  const cartDetailed = useMemo(() => {
    return cart
      .map((item, idx) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const unitPrice = getEffectivePrice(product, item.colorIdx, item.storageIdx);
        return {
          index: idx,
          product,
          colorName: product.colors?.[item.colorIdx]?.name || "پیش‌فرض",
          storageLabel: product.storages?.[item.storageIdx]?.label || "استاندارد",
          qty: item.qty,
          unitPrice,
          lineTotal: unitPrice * item.qty,
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const subtotal = useMemo(
    () => cartDetailed.reduce((acc, row) => acc + row.lineTotal, 0),
    [cartDetailed]
  );

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    return Math.round((subtotal * appliedCoupon.percent) / 100);
  }, [subtotal, appliedCoupon]);

  const shippingCost = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= 20000000 ? 0 : 350000;
  }, [subtotal]);

  const finalTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (COUPONS[code]) {
      setAppliedCoupon(COUPONS[code]);
      showToast(`کد تخفیف ${code} (${COUPONS[code].percent}٪) اعمال شد.`);
    } else {
      setAppliedCoupon(null);
      showToast("کد تخفیف نامعتبر است. از APPLE1405 استفاده کنید.");
    }
  };

  const startSandboxPayment = (e) => {
    e.preventDefault();
    if (cartDetailed.length === 0) {
      showToast("سبد خرید شما خالی است.");
      return;
    }
    if (!customerInfo.name.trim() || !customerInfo.phone.trim() || !customerInfo.address.trim()) {
      showToast("لطفاً نام، شماره تماس و آدرس تحویل را کامل وارد کنید.");
      return;
    }
    const orderDraft = {
      id: `ORD-1405-${Math.floor(1000 + Math.random() * 9000)}`,
      date: "۱۴۰۵/۰۹/۲۴",
      items: cartDetailed.map((d) => ({
        name: `${d.product.name} (${d.colorName}، ${d.storageLabel})`,
        qty: d.qty,
        price: d.unitPrice,
      })),
      total: finalTotal,
      status: "در انتظار پرداخت",
      paymentStatus: "در انتظار تایید درگاه آزمایشی",
      customerName: customerInfo.name,
      address: `${customerInfo.city} - ${customerInfo.address}`,
    };
    setPendingSandboxOrder(orderDraft);
    setView("sandbox");
  };

  const completeSandboxPayment = (outcome) => {
    if (!pendingSandboxOrder) return;
    if (outcome === "success") {
      const paidOrder = {
        ...pendingSandboxOrder,
        status: "پرداخت‌شده",
        paymentStatus: "تراکنش آزمایشی موفق (Sandbox)",
      };
      setOrders((prev) => [paidOrder, ...prev]);

      setProducts((prevProducts) =>
        prevProducts.map((p) => {
          const boughtInCart = cart.filter((c) => c.productId === p.id);
          if (boughtInCart.length === 0) return p;
          const totalBought = boughtInCart.reduce((s, item) => s + item.qty, 0);
          return { ...p, stock: Math.max(0, p.stock - totalBought) };
        })
      );

      setCart([]);
      setAppliedCoupon(null);
      setCouponInput("");
      setPendingSandboxOrder(null);
      setView("user");
      showToast(`پرداخت آزمایشی با موفقیت ثبت شد! شماره سفارش: ${paidOrder.id}`);
    } else if (outcome === "failed") {
      const failedOrder = {
        ...pendingSandboxOrder,
        status: "لغوشده",
        paymentStatus: "پرداخت آزمایشی ناموفق",
      };
      setOrders((prev) => [failedOrder, ...prev]);
      setPendingSandboxOrder(null);
      setView("cart");
      showToast("تراکنش آزمایشی ناموفق شبیه‌سازی شد و سفارش ثبت نشد.");
    } else {
      setPendingSandboxOrder(null);
      setView("cart");
      showToast("پرداخت آزمایشی لغو شد.");
    }
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (view === "category" && activeCategory !== "همه" && p.category !== activeCategory) {
          return false;
        }
        if (onlyDiscounted && !p.discountPrice) {
          return false;
        }
        if (onlyInStock && p.stock <= 0) {
          return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchCat = p.category.toLowerCase().includes(q);
          const matchSub = p.subtitle.toLowerCase().includes(q);
          return matchName || matchCat || matchSub;
        }
        return true;
      })
      .sort((a, b) => {
        const priceA = a.discountPrice || a.basePrice;
        const priceB = b.discountPrice || b.basePrice;
        if (sortBy === "price-asc") return priceA - priceB;
        if (sortBy === "price-desc") return priceB - priceA;
        if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        if (sortBy === "bestseller") return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        return 0;
      });
  }, [products, view, activeCategory, onlyDiscounted, onlyInStock, searchQuery, sortBy]);

  const handleAddAdminProduct = (e) => {
    e.preventDefault();
    const numericPrice = Number(newProdForm.basePrice);
    if (!newProdForm.name.trim() || !numericPrice || numericPrice <= 0) {
      showToast("نام محصول و قیمت معتبر (به تومان) را وارد کنید.");
      return;
    }
    const created = {
      id: `custom-${Date.now()}`,
      name: newProdForm.name.trim(),
      subtitle: newProdForm.subtitle.trim() || "محصول جدید اضافه شده از پنل مدیریت",
      category: newProdForm.category,
      subCategory: "جدید",
      isNew: true,
      isBestSeller: false,
      basePrice: numericPrice,
      discountPrice: null,
      stock: Math.max(0, Number(newProdForm.stock) || 0),
      rating: 5.0,
      reviewsCount: 1,
      badge: "اطلاعات آزمایشی",
      colors: [{ name: "استاندارد", hex: "#1D1D1F", priceDelta: 0 }],
      storages: [{ label: "نسخه پایه", priceDelta: 0 }],
      specs: {
        processor: "تراشه اختصاصی Apple Silicon",
        display: "نمایشگر باکیفیت Retina",
        camera: "سیستم تصویربرداری پیشرفته",
        battery: "شارژدهی بهینه روزانه",
        material: "ساختار باکیفیت و بادوام",
      },
      description:
        newProdForm.subtitle.trim() ||
        "این محصول به‌صورت زنده از طریق پنل مدیریت فروشگاه ایجاد شده است.",
      image: newProdForm.image,
      gallery: [newProdForm.image],
    };
    setProducts((prev) => [created, ...prev]);
    setNewProdForm({
      name: "",
      subtitle: "",
      category: "iPhone",
      basePrice: "",
      stock: "10",
      image:
        "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
    });
    showToast(`محصول «${created.name}» با موفقیت به فروشگاه اضافه شد.`);
  };

  const updateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    showToast(`وضعیت سفارش ${orderId} به «${nextStatus}» تغییر کرد.`);
  };

  const categoryProductsForStrip = useMemo(() => {
    if (activeCategory === "همه") return products.slice(0, 6);
    const matches = products.filter((p) => p.category === activeCategory);
    return matches.length > 0 ? matches : products.slice(0, 4);
  }, [products, activeCategory]);

  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== "لغوشده")
        .reduce((acc, o) => acc + o.total, 0),
    [orders]
  );

  return (
    <div dir="rtl" className="min-h-screen overflow-x-clip bg-white text-[#1D1D1F] font-sans antialiased">
      {toastMessage && (
        <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:left-6 z-50 flex items-center gap-3 rounded-2xl bg-[#1D1D1F] px-4 py-3.5 text-xs sm:text-sm text-white shadow-2xl border border-white/10">
          <Sparkles className="h-4 w-4 text-[#2997FF] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 w-full border-b border-black/10 bg-[#FBFBFD]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 text-xs">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F5F7] text-[#1D1D1F] cursor-pointer"
              aria-label="منوی ناوبری"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <button
              onClick={() => openCategory("همه")}
              className="flex items-center gap-2 font-semibold text-[#1D1D1F] hover:opacity-80 transition cursor-pointer"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-black text-white text-xs font-bold">
                
              </span>
              <span className="truncate max-w-[140px] sm:max-w-none">{brandName}</span>
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-[#1D1D1F]/85">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => openCategory(cat)}
                className={`hover:text-[#0066CC] transition cursor-pointer ${
                  (cat === "همه" && view === "home") ||
                  (view === "category" && activeCategory === cat)
                    ? "text-[#0066CC] font-semibold"
                    : ""
                }`}
              >
                {cat === "همه" ? "فروشگاه" : cat}
              </button>
            ))}
            <button
              onClick={() => navigateToView("compare")}
              className={`hover:text-[#0066CC] transition cursor-pointer ${
                view === "compare" ? "text-[#0066CC] font-semibold" : ""
              }`}
            >
              مقایسه ({compareIds.length})
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateToView("admin")}
              className={`hidden sm:flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium transition cursor-pointer ${
                view === "admin"
                  ? "bg-[#0066CC] text-white"
                  : "bg-[#F5F5F7] text-[#1D1D1F] hover:bg-neutral-200"
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>پنل مدیریت</span>
            </button>

            <button
              onClick={() => navigateToView("user")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1D1D1F]/85 hover:bg-[#F5F5F7] hover:text-[#0066CC] transition cursor-pointer"
              title="حساب کاربری"
            >
              <User className="h-4 w-4" />
            </button>

            <button
              onClick={() => navigateToView("cart")}
              className="relative flex items-center gap-1.5 rounded-full bg-[#0071E3] px-3.5 py-2 text-white font-medium hover:bg-[#0077ED] transition cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{cart.reduce((s, i) => s + i.qty, 0)}</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-black/10 bg-white px-4 py-4 space-y-2 text-xs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => openCategory(cat)}
                className="w-full text-right rounded-xl px-3.5 py-2.5 font-medium hover:bg-[#F5F5F7] flex items-center justify-between cursor-pointer"
              >
                <span>{CATEGORY_LABELS[cat] || cat}</span>
                <span className="text-[#6E6E73]">←</span>
              </button>
            ))}
            <div className="pt-2 border-t border-black/10 grid grid-cols-2 gap-2">
              <button
                onClick={() => navigateToView("compare")}
                className="rounded-xl bg-[#F5F5F7] py-2.5 px-3 font-medium text-center cursor-pointer"
              >
                مقایسه ({compareIds.length})
              </button>
              <button
                onClick={() => navigateToView("admin")}
                className="rounded-xl bg-[#0071E3] text-white py-2.5 px-3 font-medium text-center cursor-pointer"
              >
                پنل مدیریت
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Announcement Bar */}
      <div className="bg-[#F5F5F7] border-b border-black/5 py-2.5 px-4 text-center text-xs text-[#1D1D1F]">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center gap-2">
          <span>{announcement}</span>
          <button
            onClick={() => {
              setOnlyDiscounted(true);
              setView("category");
              setActiveCategory("همه");
            }}
            className="text-[#0066CC] hover:underline font-medium cursor-pointer"
          >
            مشاهده تخفیف‌ها ←
          </button>
        </div>
      </div>

      {/* Category Horizontal Strip */}
      {(view === "home" || view === "category") && (
        <section className="bg-white border-b border-black/5 py-5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-3.5">
              <h2 className="text-xs sm:text-sm font-semibold text-[#6E6E73]">
                دسترسی سریع به مدل‌ها — {CATEGORY_LABELS[activeCategory]}
              </h2>
              <span className="text-[11px] text-[#6E6E73]">
                نمایش {categoryProductsForStrip.length} مدل
              </span>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 snap-x">
              {categoryProductsForStrip.map((prod) => (
                <div
                  key={prod.id}
                  className="min-w-[140px] max-w-[140px] shrink-0 snap-start flex flex-col items-center text-center group"
                >
                  <button
                    onClick={() => openProductDetail(prod)}
                    className="h-24 w-28 rounded-2xl bg-[#F5F5F7] overflow-hidden mb-2 flex items-center justify-center cursor-pointer"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </button>
                  <button
                    onClick={() => openProductDetail(prod)}
                    className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#0066CC] line-clamp-1 cursor-pointer"
                  >
                    {prod.name}
                  </button>
                  {prod.isNew ? (
                    <span className="mt-1 text-[10px] font-semibold text-[#BF4800]">جدید</span>
                  ) : (
                    <span className="mt-1 text-[10px] text-[#6E6E73]">{prod.category}</span>
                  )}
                  <div className="mt-1.5 flex items-center gap-2 text-[11px]">
                    <button
                      onClick={() => openProductDetail(prod)}
                      className="text-[#0066CC] hover:underline py-0.5 cursor-pointer"
                    >
                      بررسی
                    </button>
                    <span className="text-neutral-300">|</span>
                    <button
                      onClick={() => addToCart(prod, 0, 0, 1)}
                      className="text-[#0066CC] hover:underline py-0.5 cursor-pointer"
                    >
                      خرید
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {view === "home" && (
          <div className="space-y-12 sm:space-y-16">
            <section className="rounded-3xl bg-[#F5F5F7] overflow-hidden border border-black/5">
              <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 sm:gap-8 p-6 sm:p-12 lg:p-16">
                <div className="space-y-4 sm:space-y-5 text-right">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] sm:text-xs font-medium text-[#6E6E73] shadow-xs">
                    <span>الهام‌گرفته از طراحی مینیمال اپل</span>
                    <span>•</span>
                    <span className="text-[#0066CC]">واحد پول: تومان</span>
                  </div>
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1D1D1F] leading-tight">
                    آیفون ۱۶ پرو مکس
                  </h1>
                  <p className="text-sm sm:text-xl text-[#6E6E73] max-w-xl leading-relaxed">
                    قدرت بی‌سابقه تراشه A18 Pro، بدنه تیتانیومی مقاوم و کنترل دوربین حرفه‌ای.
                    همه چیز برای تجربه نسل جدید.
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                    <button
                      onClick={() => addToCart(products[0], 0, 0, 1)}
                      className="w-full sm:w-auto rounded-full bg-[#0071E3] px-7 py-3 text-xs sm:text-sm font-medium text-white hover:bg-[#0077ED] transition cursor-pointer"
                    >
                      خرید ({formatToman(getEffectivePrice(products[0], 0, 0))})
                    </button>
                    <button
                      onClick={() => openProductDetail(products[0])}
                      className="w-full sm:w-auto rounded-full border border-[#0066CC] px-7 py-3 text-xs sm:text-sm font-medium text-[#0066CC] hover:bg-[#0066CC]/5 transition cursor-pointer"
                    >
                      اطلاعات بیشتر
                    </button>
                  </div>
                </div>
                <div className="relative h-60 sm:h-96 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <img
                    src={products[0].image}
                    alt={products[0].name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-3xl bg-[#FBFBFD] border border-black/10 p-4 sm:p-6 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">کاتالوگ محصولات</h2>
                  <p className="text-xs sm:text-sm text-[#6E6E73]">
                    جستجو، فیلتر و مقایسه محصولات با قیمت‌گذاری زنده به تومان
                  </p>
                </div>

                <div className="relative w-full lg:w-96">
                  <Search className="h-4 w-4 text-[#6E6E73] absolute right-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="جستجوی آیفون، مک‌بوک، آیپد، واچ یا ایرپاد..."
                    className="w-full rounded-full bg-white border border-black/15 pr-10 pl-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-[#0071E3]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-black/5 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-[#6E6E73] ml-1" />
                  <button
                    onClick={() => setOnlyDiscounted((v) => !v)}
                    className={`rounded-full px-3.5 py-2 font-medium transition cursor-pointer ${
                      onlyDiscounted
                        ? "bg-[#0071E3] text-white"
                        : "bg-[#F5F5F7] text-[#1D1D1F] hover:bg-neutral-200"
                    }`}
                  >
                    فقط تخفیف‌دارها
                  </button>
                  <button
                    onClick={() => setOnlyInStock((v) => !v)}
                    className={`rounded-full px-3.5 py-2 font-medium transition cursor-pointer ${
                      onlyInStock
                        ? "bg-[#0071E3] text-white"
                        : "bg-[#F5F5F7] text-[#1D1D1F] hover:bg-neutral-200"
                    }`}
                  >
                    موجود در انبار
                  </button>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
                  <span className="text-[#6E6E73]">مرتب‌سازی:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-xl bg-white border border-black/15 px-3 py-2 text-xs focus:outline-none focus:border-[#0071E3]"
                  >
                    <option value="featured">پیشنهادی</option>
                    <option value="newest">جدیدترین‌ها</option>
                    <option value="bestseller">پرفروش‌ترین‌ها</option>
                    <option value="price-asc">ارزان‌ترین به گران‌ترین</option>
                    <option value="price-desc">گران‌ترین به ارزان‌ترین</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 pt-2">
                {filteredProducts.map((prod) => {
                  const activePrice = getEffectivePrice(prod, 0, 0);
                  const isCompared = compareIds.includes(prod.id);
                  const isWished = wishlist.includes(prod.id);

                  return (
                    <div
                      key={prod.id}
                      className="group rounded-3xl bg-white border border-black/10 p-4 sm:p-5 flex flex-col justify-between hover:shadow-lg transition duration-300"
                    >
                      <div>
                        <div className="relative h-48 sm:h-52 rounded-2xl bg-[#F5F5F7] overflow-hidden mb-4">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            onClick={() => openProductDetail(prod)}
                            className="h-full w-full object-cover group-hover:scale-105 transition duration-500 cursor-pointer"
                          />
                          <div className="absolute top-3 right-3 flex items-center gap-1.5">
                            {prod.isNew && (
                              <span className="rounded-full bg-[#BF4800] text-white px-2.5 py-0.5 text-[10px] font-semibold">
                                جدید
                              </span>
                            )}
                            <span className="rounded-full bg-white/90 text-[#6E6E73] px-2.5 py-0.5 text-[10px]">
                              {prod.badge}
                            </span>
                          </div>
                          <button
                            onClick={() => toggleWishlist(prod.id)}
                            className="absolute top-3 left-3 h-9 w-9 rounded-full bg-white/95 flex items-center justify-center text-[#1D1D1F] hover:text-red-500 transition cursor-pointer"
                            title="افزودن به علاقه‌مندی‌ها"
                          >
                            <Heart
                              className={`h-4 w-4 ${isWished ? "fill-red-500 text-red-500" : ""}`}
                            />
                          </button>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-[#6E6E73] mb-1">
                          <span>{CATEGORY_LABELS[prod.category] || prod.category}</span>
                          <span className="flex items-center gap-1 text-amber-600 font-medium">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            {prod.rating} ({prod.reviewsCount})
                          </span>
                        </div>

                        <h3
                          onClick={() => openProductDetail(prod)}
                          className="text-base sm:text-lg font-bold text-[#1D1D1F] group-hover:text-[#0066CC] transition cursor-pointer"
                        >
                          {prod.name}
                        </h3>
                        <p className="text-xs text-[#6E6E73] mt-1 line-clamp-2">{prod.subtitle}</p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-black/5">
                        <div className="flex items-baseline justify-between mb-3 gap-2">
                          <div>
                            {prod.discountPrice ? (
                              <div className="flex flex-col">
                                <span className="text-[11px] line-through text-[#6E6E73]">
                                  {formatToman(prod.basePrice)}
                                </span>
                                <span className="text-sm sm:text-base font-bold text-[#1D1D1F]">
                                  {formatToman(activePrice)}
                                </span>
                              </div>
                            ) : (
                              <span className="text-sm sm:text-base font-bold text-[#1D1D1F]">
                                {formatToman(activePrice)}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full shrink-0">
                            موجودی: {prod.stock}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => addToCart(prod, 0, 0, 1)}
                            className="flex-1 rounded-full bg-[#0071E3] py-2.5 text-xs font-medium text-white hover:bg-[#0077ED] transition cursor-pointer"
                          >
                            افزودن به سبد خرید
                          </button>
                          <button
                            onClick={() => toggleCompare(prod.id)}
                            className={`rounded-full h-9 w-9 inline-flex items-center justify-center border transition cursor-pointer ${
                              isCompared
                                ? "border-[#0071E3] bg-[#0071E3]/10 text-[#0066CC]"
                                : "border-black/15 text-[#1D1D1F] hover:bg-[#F5F5F7]"
                            }`}
                            title="مقایسه محصول"
                          >
                            <Scale className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {view === "category" && (
          <div className="space-y-8">
            <div className="rounded-3xl bg-[#F5F5F7] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0066CC] mb-1">دسته‌بندی تخصصی</p>
                <h1 className="text-2xl sm:text-4xl font-bold text-[#1D1D1F]">
                  {CATEGORY_LABELS[activeCategory]}
                </h1>
              </div>
              <button
                onClick={() => openCategory("همه")}
                className="self-start md:self-auto rounded-full bg-white px-5 py-2.5 text-xs font-medium border border-black/10 hover:bg-neutral-100 cursor-pointer"
              >
                بازگشت به صفحه اصلی
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-3xl bg-white border border-black/10 p-5 flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={prod.image}
                      alt={prod.name}
                      onClick={() => openProductDetail(prod)}
                      className="h-48 w-full object-cover rounded-2xl bg-[#F5F5F7] mb-4 cursor-pointer"
                    />
                    <h3
                      onClick={() => openProductDetail(prod)}
                      className="text-lg font-bold cursor-pointer hover:text-[#0066CC]"
                    >
                      {prod.name}
                    </h3>
                    <p className="text-xs text-[#6E6E73] mt-1">{prod.subtitle}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between gap-2">
                    <span className="font-bold text-xs sm:text-sm">
                      {formatToman(getEffectivePrice(prod, 0, 0))}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => openProductDetail(prod)}
                        className="rounded-full border border-black/15 px-3.5 py-2 text-xs hover:bg-[#F5F5F7] cursor-pointer"
                      >
                        جزئیات
                      </button>
                      <button
                        onClick={() => addToCart(prod, 0, 0, 1)}
                        className="rounded-full bg-[#0071E3] text-white px-4 py-2 text-xs hover:bg-[#0077ED] cursor-pointer"
                      >
                        خرید
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "product" && selectedProduct && (
          <div className="space-y-8">
            <button
              onClick={() => openCategory("همه")}
              className="text-xs text-[#0066CC] hover:underline cursor-pointer"
            >
              ← بازگشت به فروشگاه
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              <div
                onClick={() => setZoomed((z) => !z)}
                className="relative h-72 sm:h-[420px] rounded-3xl bg-[#F5F5F7] overflow-hidden border border-black/10 cursor-zoom-in"
              >
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className={`h-full w-full object-cover transition duration-500 ${
                    zoomed ? "scale-125" : "scale-100"
                  }`}
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] text-[#1D1D1F]">
                  <ZoomIn className="h-3.5 w-3.5" />
                  <span>{zoomed ? "بزرگ‌نمایی فعال" : "بزرگ‌نمایی تصویر"}</span>
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
                    {selectedProduct.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#6E6E73] mt-1">
                    {selectedProduct.subtitle}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <label className="text-xs font-semibold text-[#1D1D1F]">
                    رنگ: {selectedProduct.colors?.[detailColorIdx]?.name}
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {selectedProduct.colors?.map((c, idx) => (
                      <button
                        key={idx}
                        onClick={() => setDetailColorIdx(idx)}
                        className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs border transition cursor-pointer ${
                          detailColorIdx === idx
                            ? "border-[#0071E3] bg-[#0071E3]/10 font-semibold"
                            : "border-black/15 bg-white"
                        }`}
                      >
                        <span
                          style={{ backgroundColor: c.hex }}
                          className="h-4 w-4 rounded-full border border-black/20"
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label className="text-xs font-semibold text-[#1D1D1F]">ظرفیت / نسخه:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {selectedProduct.storages?.map((st, idx) => (
                      <button
                        key={idx}
                        onClick={() => setDetailStorageIdx(idx)}
                        className={`rounded-2xl p-3 text-right border transition cursor-pointer ${
                          detailStorageIdx === idx
                            ? "border-[#0071E3] bg-[#0071E3]/5 font-semibold"
                            : "border-black/15 bg-white"
                        }`}
                      >
                        <div className="text-xs text-[#1D1D1F]">{st.label}</div>
                        <div className="text-[11px] text-[#6E6E73] mt-0.5">
                          {st.priceDelta > 0 ? `+ ${formatToman(st.priceDelta)}` : "قیمت پایه"}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F5F5F7] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#6E6E73]">قیمت نهایی</div>
                    <div className="text-xl sm:text-2xl font-bold text-[#1D1D1F] mt-1">
                      {formatToman(
                        getEffectivePrice(selectedProduct, detailColorIdx, detailStorageIdx)
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => toggleWishlist(selectedProduct.id)}
                      className="h-11 w-11 inline-flex items-center justify-center rounded-full border border-black/15 bg-white cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          wishlist.includes(selectedProduct.id) ? "fill-red-500 text-red-500" : ""
                        }`}
                      />
                    </button>
                    <button
                      onClick={() =>
                        addToCart(selectedProduct, detailColorIdx, detailStorageIdx, 1)
                      }
                      className="flex-1 sm:flex-initial rounded-full bg-[#0071E3] px-7 py-3 text-xs sm:text-sm font-medium text-white hover:bg-[#0077ED] transition cursor-pointer"
                    >
                      افزودن به سبد خرید
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === "compare" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-2">
              <h1 className="text-xl sm:text-2xl font-bold">مقایسه محصولات</h1>
              <button
                onClick={() => openCategory("همه")}
                className="rounded-full bg-[#F5F5F7] px-4 py-2 text-xs font-medium cursor-pointer"
              >
                بازگشت
              </button>
            </div>
            <div className="overflow-x-auto rounded-3xl border border-black/10">
              <table className="w-full text-right text-xs border-collapse">
                <thead className="bg-[#F5F5F7]">
                  <tr>
                    <th className="p-3.5 font-semibold text-[#6E6E73] w-32">ویژگی</th>
                    {compareIds.map((id) => {
                      const p = products.find((item) => item.id === id);
                      if (!p) return null;
                      return (
                        <th key={id} className="p-3.5 min-w-[190px]">
                          <div className="text-sm font-bold text-[#1D1D1F]">{p.name}</div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  <tr>
                    <td className="p-3.5 font-semibold text-[#6E6E73]">قیمت</td>
                    {compareIds.map((id) => {
                      const p = products.find((item) => item.id === id);
                      return (
                        <td key={id} className="p-3.5 font-bold text-[#0066CC]">
                          {p ? formatToman(getEffectivePrice(p, 0, 0)) : "-"}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#6E6E73]">پردازنده</td>
                    {compareIds.map((id) => {
                      const p = products.find((item) => item.id === id);
                      return (
                        <td key={id} className="p-3.5">
                          {p?.specs.processor}
                        </td>
                      );
                    })}
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold text-[#6E6E73]">نمایشگر</td>
                    {compareIds.map((id) => {
                      const p = products.find((item) => item.id === id);
                      return (
                        <td key={id} className="p-3.5">
                          {p?.specs.display}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {view === "cart" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="lg:col-span-2 space-y-4">
              <h1 className="text-xl sm:text-2xl font-bold">سبد خرید شما</h1>
              {cartDetailed.length === 0 ? (
                <div className="rounded-3xl bg-[#F5F5F7] p-8 text-center space-y-4">
                  <p className="text-xs sm:text-sm text-[#6E6E73]">سبد خرید شما خالی است.</p>
                  <button
                    onClick={() => openCategory("همه")}
                    className="rounded-full bg-[#0071E3] text-white px-6 py-2.5 text-xs font-medium cursor-pointer"
                  >
                    مشاهده محصولات
                  </button>
                </div>
              ) : (
                cartDetailed.map((row) => (
                  <div
                    key={row.index}
                    className="rounded-2xl border border-black/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white"
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={row.product.image}
                        alt={row.product.name}
                        className="h-16 w-16 rounded-xl object-cover bg-[#F5F5F7] shrink-0"
                      />
                      <div>
                        <h3 className="font-bold text-sm">{row.product.name}</h3>
                        <p className="text-[11px] text-[#6E6E73] mt-0.5">
                          {row.colorName} • {row.storageLabel}
                        </p>
                        <p className="text-xs font-semibold text-[#0066CC] mt-1">
                          {formatToman(row.unitPrice)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-black/5">
                      <div className="flex items-center gap-2 rounded-full border border-black/15 px-2.5 py-1">
                        <button
                          onClick={() => updateCartQty(row.index, -1)}
                          className="p-1.5 hover:text-[#0071E3] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-xs font-semibold px-1">{row.qty}</span>
                        <button
                          onClick={() => updateCartQty(row.index, 1)}
                          className="p-1.5 hover:text-[#0071E3] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-xs sm:text-sm font-bold">
                        {formatToman(row.lineTotal)}
                      </span>
                      <button
                        onClick={() => removeCartItem(row.index)}
                        className="text-red-500 hover:bg-red-50 p-2 rounded-full cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="rounded-3xl bg-[#F5F5F7] p-5 sm:p-6 space-y-5 h-fit border border-black/5">
              <h2 className="text-base sm:text-lg font-bold">خلاصه سفارش و تسویه حساب</h2>

              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="کد تخفیف (APPLE1405)"
                  className="flex-1 rounded-xl bg-white border border-black/15 px-3 py-2.5 text-xs focus:outline-none focus:border-[#0071E3]"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#1D1D1F] text-white px-4 py-2.5 text-xs font-medium cursor-pointer"
                >
                  اعمال
                </button>
              </form>

              <div className="space-y-2 text-xs border-t border-black/10 pt-4">
                <div className="flex justify-between">
                  <span className="text-[#6E6E73]">جمع کل کالاها</span>
                  <span className="font-medium">{formatToman(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>تخفیف ({appliedCoupon?.code})</span>
                    <span>- {formatToman(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#6E6E73]">هزینه ارسال</span>
                  <span className="font-medium">
                    {shippingCost === 0 ? "رایگان" : formatToman(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-black/10">
                  <span>مبلغ قابل پرداخت</span>
                  <span>{formatToman(finalTotal)}</span>
                </div>
              </div>

              <form onSubmit={startSandboxPayment} className="space-y-3 pt-2">
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  placeholder="نام و نام خانوادگی"
                  className="w-full rounded-xl bg-white border border-black/15 px-3 py-2.5 text-xs"
                />
                <input
                  type="text"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  placeholder="شماره موبایل"
                  className="w-full rounded-xl bg-white border border-black/15 px-3 py-2.5 text-xs"
                />
                <input
                  type="text"
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  placeholder="نشانی کامل تحویل"
                  className="w-full rounded-xl bg-white border border-black/15 px-3 py-2.5 text-xs"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#0071E3] py-3 text-xs font-semibold text-white hover:bg-[#0077ED] transition cursor-pointer"
                >
                  پرداخت آزمایشی (Sandbox)
                </button>
              </form>
            </div>
          </div>
        )}

        {view === "sandbox" && pendingSandboxOrder && (
          <div className="max-w-xl mx-auto rounded-3xl border border-black/15 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-black/10 pb-4 gap-2">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-6 w-6 text-[#0071E3] shrink-0" />
                <div>
                  <h1 className="text-base sm:text-lg font-bold">درگاه پرداخت آزمایشی</h1>
                  <p className="text-[11px] sm:text-xs text-[#6E6E73]">
                    حالت شبیه‌ساز • بدون دریافت اطلاعات کارت واقعی
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-[11px] font-semibold shrink-0">
                Sandbox
              </span>
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#6E6E73]">شماره سفارش</span>
                <span className="font-mono font-semibold">{pendingSandboxOrder.id}</span>
              </div>
              <div className="flex justify-between text-sm font-bold pt-2 border-t border-black/10">
                <span>مبلغ قابل پرداخت</span>
                <span className="text-[#0066CC]">{formatToman(pendingSandboxOrder.total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => completeSandboxPayment("success")}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-600 text-white py-3 text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>پرداخت موفق</span>
              </button>
              <button
                onClick={() => completeSandboxPayment("failed")}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-red-600 text-white py-3 text-xs font-semibold hover:bg-red-700 cursor-pointer"
              >
                <XCircle className="h-4 w-4" />
                <span>پرداخت ناموفق</span>
              </button>
              <button
                onClick={() => completeSandboxPayment("cancel")}
                className="rounded-2xl border border-black/15 py-3 text-xs font-medium hover:bg-[#F5F5F7] cursor-pointer"
              >
                لغو تراکنش
              </button>
            </div>
          </div>
        )}

        {view === "user" && (
          <div className="space-y-6">
            <div className="rounded-3xl bg-[#F5F5F7] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-xl sm:text-2xl font-bold">پنل کاربری — {customerInfo.name}</h1>
                <p className="text-xs text-[#6E6E73] mt-1">{customerInfo.address}</p>
              </div>
              <span className="self-start sm:self-auto rounded-full bg-white px-4 py-2 text-xs font-medium border border-black/10">
                سفارش‌ها: {orders.length}
              </span>
            </div>

            <div className="space-y-4">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="rounded-2xl border border-black/10 p-4 sm:p-5 bg-white space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 pb-3">
                    <div className="flex items-center gap-2.5">
                      <Package className="h-4 w-4 text-[#0066CC]" />
                      <span className="font-bold text-sm">{ord.id}</span>
                      <span className="text-[#6E6E73]">{ord.date}</span>
                    </div>
                    <span className="rounded-full bg-blue-50 text-[#0066CC] px-3 py-1 font-semibold">
                      {ord.status}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {ord.items.map((it, i) => (
                      <div key={i} className="flex justify-between gap-2">
                        <span>
                          {it.name} × {it.qty}
                        </span>
                        <span className="font-medium shrink-0">
                          {formatToman(it.price * it.qty)}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between font-bold text-sm pt-2 border-t border-black/5">
                    <span>مبلغ کل</span>
                    <span>{formatToman(ord.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "admin" && (
          <div className="space-y-8">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold">پنل مدیریت فروشگاه</h1>
              <p className="text-xs text-[#6E6E73] mt-1">
                مدیریت محصولات، موجودی، وضعیت سفارش‌ها و تنظیمات برند
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-[#F5F5F7] p-4 sm:p-5">
                <div className="text-[11px] sm:text-xs text-[#6E6E73]">تعداد محصولات</div>
                <div className="text-xl sm:text-2xl font-bold mt-1">{products.length}</div>
              </div>
              <div className="rounded-2xl bg-[#F5F5F7] p-4 sm:p-5">
                <div className="text-[11px] sm:text-xs text-[#6E6E73]">تعداد سفارش‌ها</div>
                <div className="text-xl sm:text-2xl font-bold mt-1">{orders.length}</div>
              </div>
              <div className="rounded-2xl bg-[#F5F5F7] p-4 sm:p-5 col-span-2 lg:col-span-2">
                <div className="text-[11px] sm:text-xs text-[#6E6E73]">درآمد کل</div>
                <div className="text-lg sm:text-2xl font-bold mt-1 text-[#0066CC]">
                  {formatToman(totalRevenue)}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-black/10 p-4 sm:p-6 bg-white space-y-4">
              <h2 className="text-sm sm:text-base font-bold">تنظیمات برند و نوار اطلاع‌رسانی</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[#6E6E73] mb-1.5">نام فروشگاه</label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5"
                  />
                </div>
                <div>
                  <label className="block text-[#6E6E73] mb-1.5">نوار اطلاع‌رسانی</label>
                  <input
                    type="text"
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-black/10 p-4 sm:p-6 bg-white space-y-4">
              <h2 className="text-sm sm:text-base font-bold">افزودن محصول جدید</h2>
              <form
                onSubmit={handleAddAdminProduct}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs"
              >
                <input
                  type="text"
                  value={newProdForm.name}
                  onChange={(e) => setNewProdForm({ ...newProdForm, name: e.target.value })}
                  placeholder="نام محصول"
                  className="rounded-xl border border-black/15 px-3 py-2.5"
                />
                <select
                  value={newProdForm.category}
                  onChange={(e) => setNewProdForm({ ...newProdForm, category: e.target.value })}
                  className="rounded-xl border border-black/15 px-3 py-2.5"
                >
                  <option value="iPhone">iPhone</option>
                  <option value="Mac">Mac</option>
                  <option value="iPad">iPad</option>
                  <option value="Watch">Watch</option>
                  <option value="AirPods">AirPods</option>
                  <option value="Accessories">Accessories</option>
                </select>
                <input
                  type="number"
                  value={newProdForm.basePrice}
                  onChange={(e) => setNewProdForm({ ...newProdForm, basePrice: e.target.value })}
                  placeholder="قیمت (تومان)"
                  className="rounded-xl border border-black/15 px-3 py-2.5"
                />
                <input
                  type="number"
                  value={newProdForm.stock}
                  onChange={(e) => setNewProdForm({ ...newProdForm, stock: e.target.value })}
                  placeholder="موجودی"
                  className="rounded-xl border border-black/15 px-3 py-2.5"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#0071E3] text-white font-semibold py-2.5 hover:bg-[#0077ED] cursor-pointer"
                >
                  ثبت محصول
                </button>
              </form>
            </div>

            {/* Order Status Management */}
            <div className="rounded-3xl border border-black/10 p-4 sm:p-6 bg-white space-y-4">
              <h2 className="text-sm sm:text-base font-bold">مدیریت وضعیت سفارش‌ها</h2>
              <div className="space-y-3 text-xs">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-2xl bg-[#F5F5F7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span className="font-bold">{ord.id}</span> • {ord.customerName} •{" "}
                      <span className="font-semibold text-[#0066CC]">
                        {formatToman(ord.total)}
                      </span>
                    </div>
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                      className="rounded-xl bg-white border border-black/15 px-3 py-2 text-xs"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-black/10 overflow-hidden bg-white">
              <div className="p-4 sm:p-5 border-b border-black/10 font-bold text-sm">
                مدیریت موجودی محصولات
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-[#F5F5F7] text-[#6E6E73]">
                    <tr>
                      <th className="p-3.5">محصول</th>
                      <th className="p-3.5">دسته</th>
                      <th className="p-3.5">موجودی</th>
                      <th className="p-3.5">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="p-3.5 font-semibold">{p.name}</td>
                        <td className="p-3.5">{p.category}</td>
                        <td className="p-3.5 font-bold">{p.stock}</td>
                        <td className="p-3.5 flex items-center gap-2">
                          <button
                            onClick={() =>
                              setProducts((prev) =>
                                prev.map((item) =>
                                  item.id === p.id ? { ...item, stock: item.stock + 1 } : item
                                )
                              )
                            }
                            className="rounded-lg bg-[#F5F5F7] px-3 py-1.5 hover:bg-neutral-200 cursor-pointer"
                          >
                            +۱ موجودی
                          </button>
                          <button
                            onClick={() =>
                              setProducts((prev) => prev.filter((item) => item.id !== p.id))
                            }
                            className="rounded-lg bg-red-50 text-red-600 px-3 py-1.5 hover:bg-red-100 cursor-pointer"
                          >
                            حذف
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-[#F5F5F7] border-t border-black/10 mt-16 text-xs text-[#6E6E73]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="space-y-2.5">
            <div className="font-bold text-sm text-[#1D1D1F]">{brandName}</div>
            <p className="leading-relaxed">
              پلتفرم فروشگاهی با الهام از طراحی مینیمال اپل برای بازار ایران، با واحد پول تومان و
              درگاه پرداخت آزمایشی.
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-semibold text-[#1D1D1F]">دسته‌بندی‌ها</div>
            {["iPhone", "Mac", "iPad", "Watch", "AirPods", "Accessories"].map((c) => (
              <div key={c}>
                <button onClick={() => openCategory(c)} className="hover:underline py-0.5 cursor-pointer">
                  {CATEGORY_LABELS[c]}
                </button>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <div className="font-semibold text-[#1D1D1F]">بخش‌های کاربری</div>
            <div>
              <button onClick={() => navigateToView("cart")} className="hover:underline py-0.5 cursor-pointer">
                سبد خرید و تسویه حساب
              </button>
            </div>
            <div>
              <button onClick={() => navigateToView("user")} className="hover:underline py-0.5 cursor-pointer">
                پنل کاربری و سفارش‌ها
              </button>
            </div>
            <div>
              <button onClick={() => navigateToView("admin")} className="hover:underline py-0.5 cursor-pointer">
                پنل مدیریت
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-semibold text-[#1D1D1F]">مشخصات فنی</div>
            <div>منطقه زمانی: Asia/Tehran</div>
            <div>تقویم: هجری شمسی</div>
            <div>پرداخت: Sandbox آزمایشی</div>
          </div>
        </div>
        <div className="border-t border-black/10 py-5 px-4 text-center text-[11px]">
          © ۱۴۰۵ {brandName} — تمامی حقوق محفوظ است.
        </div>
      </footer>
    </div>
  );
}
