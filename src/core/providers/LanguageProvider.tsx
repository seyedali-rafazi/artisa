"use client";

import React, { createContext, useContext, useMemo, useCallback } from "react";

type LanguageContextType = {
  dir: "rtl";
  t: (key: string) => string;
};

const translations: Record<string, string> = {
  // Header
  brandName: "آرتیسا",
  brandSubtitle: "گالری آنلاین تابلو و هنر دیواری",
  searchPlaceholder: "جستجوی تابلو، هنر دیواری...",
  loginSignup: "ورود | ثبت نام",
  cart: "سبد خرید",
  trackOrder: "پیگیری سفارش",
  home: "خانه",
  products: "محصولات",
  categories: "دسته‌بندی آثار",
  amazingOffers: "پیشنهادات ویژه",
  bestSellers: "پرفروش‌ترین‌ها",
  newArrivals: "جدیدترین آثار",
  blog: "مجله هنر",
  contactUs: "تماس با ما",
  aboutUs: "درباره ما",
  termsAndConditions: "شرایط و قوانین",

  // Banner / Slider
  sliderTitle1: "یک دیوار خالی، منتظر یک اثر هنری است",
  sliderDesc1: "با آثار هنری بی‌نظیر و دست‌ساز، فضای خود را به گالری شخصی‌تان تبدیل کنید.",
  sliderTitle2: "لطافت شکوفه و بافت سه‌بعدی روی بوم",
  sliderDesc2: "تابلوهای برجسته و تکسچر اورجینال، خلق‌شده با ظرافت دست هنرمندان ایرانی.",
  sliderTitle3: "شکوه رنگ و قدرت در آثار خاص آرتیسا",
  sliderDesc3: "تابلوهای نقاشی منحصربه‌فرد با رنگ‌های جسورانه و گواهی اصالت اثر.",
  sliderBtn: "مشاهده آثار",

  // Services
  serviceDelivery: "ارسال مطمئن آثار هنری",
  serviceDeliveryDesc: "بسته‌بندی تخصصی و تحویل درب منزل",
  serviceSupport: "پشتیبانی ۲۴/۷",
  serviceSupportDesc: "مشاوره هنری آنلاین در تمام روزهای هفته",
  serviceGuarantee: "ضمانت اصالت اثر",
  serviceGuaranteeDesc: "گواهی اصالت برای تمام آثار",
  servicePayment: "پرداخت در محل",
  servicePaymentDesc: "امکان پرداخت وجه پس از تحویل اثر",

  // Specials
  specialOffersTitle: "آثار ویژه با قیمت استثنایی",
  specialOffersSubtitle: "فرصت محدود برای تهیه آثار هنری",
  viewAll: "مشاهده همه",
  timeLeft: "زمان باقی‌مانده:",

  // Categories
  categoriesTitle: "دسته‌بندی آثار هنری",
  categoryPainting: "تابلو نقاشی",
  categoryWallArt: "لیپان آرت",
  categorySculpture: "مجسمه و دکوری",
  categoryFrame: "قاب و فریم",
  categoryModernArt: "هنر مدرن",
  categoryGift: "هدایای هنری",

  // Best Sellers
  bestSellersTitle: "پرفروش‌ترین آثار آرتیسا",
  bestSellersSubtitle: "انتخاب‌های محبوب هنردوستان در این ماه",

  // New Products
  newProductsTitle: "محصولات جدید آرتیسا",
  newProductsSubtitle:
    "تازه‌ترین آثار هنری و تابلوهای نقاشی اضافه شده به گالری",

  // Blog
  blogTitle: "مجله هنر آرتیسا",
  blogSubtitle: "مقالات، ایده‌ها و راهنمای چیدمان هنری برای خانه شما",
  readMore: "ادامه مطلب",

  // Product details
  productDetails: "جزئیات اثر",
  specifications: "مشخصات فنی",
  addToCart: "افزودن به سبد خرید",
  addedToCart: "به سبد خرید اضافه شد",
  installment: "خرید اقساطی",
  installmentDesc: "امکان خرید در اقساط ۳ تا ۱۲ ماه بدون ضامن",
  vendor: "هنرمند / گالری:",
  rating: "امتیاز:",
  comments: "نظرات خریداران",
  addComment: "ثبت نظر",

  // Cart & Checkout
  cartTitle: "سبد خرید شما",
  emptyCart: "سبد خرید شما خالی است!",
  totalPrice: "مبلغ کل:",
  checkoutBtn: "ادامه جهت ثبت سفارش",
  addressInfo: "اطلاعات ارسال",
  fullName: "نام و نام خانوادگی",
  phoneNumber: "شماره تماس",
  postalCode: "کد پستی",
  address: "آدرس دقیق پستی",
  paymentMethod: "روش پرداخت",
  onlinePayment: "پرداخت آنلاین بانکی",
  cardPayment: "کارت به کارت",
  completeOrder: "ثبت و پرداخت نهایی",
  orderSuccess: "سفارش شما با موفقیت ثبت شد!",
  orderId: "کد سفارش:",
  trackBtn: "رهگیری سفارش",

  clearAll: "پاک کردن همه",

  // FAQ
  faqTitle: "سوالات متداول",
  faqSubtitle: "پاسخ به رایج‌ترین سوالات شما درباره خرید آثار هنری",

  // Track Order
  trackOrderTitle: "رهگیری وضعیت سفارش",
  trackInputPlaceholder: "شماره سفارش (مانند ORD-10042)...",
  trackSubmit: "رهگیری سفارش",
  orderStatus: "وضعیت سفارش:",
  statusReceived: "سفارش ثبت شده",
  statusPaymentReview: "بررسی و تایید پرداخت",
  statusProcessing: "در حال آماده‌سازی و بسته‌بندی",
  statusShipped: "تحویل به پست یا پیک اختصاصی",
  statusDelivered: "تحویل داده شده",
  paymentPendingReview: "در انتظار بررسی فیش واریز",
  paymentApproved: "پرداخت تایید شده",
  paymentRejected: "فیش واریزی رد شده",
  paymentPending: "در انتظار پرداخت",

  // Footer
  newsletterTitle: "عضویت در خبرنامه آرتیسا",
  newsletterDesc: "از جدیدترین آثار و رویدادهای هنری باخبر شوید",
  subscribeBtn: "عضویت",
  footerAbout:
    "گالری آنلاین آرتیسا از سال ۱۴۰۵ با هدف در دسترس قرار دادن آثار هنری اورجینال برای علاقه‌مندان هنر فعالیت می‌کند. ما پل ارتباطی بین هنرمندان ایرانی و هنردوستان سراسر کشور هستیم.",
  quickLinks: "دسترسی سریع",
  customerService: "خدمات مشتریان",
  copyright: "© ۱۴۰۵ کلیه حقوق برای گالری آرتیسا محفوظ است.",

  // Profile
  profile: "پروفایل",
  profileTitle: "پروفایل کاربری",
  profileInfo: "اطلاعات حساب",
  editProfile: "ویرایش پروفایل",
  changePassword: "تغییر رمز عبور",
  savedAddresses: "آدرس‌های من",
  orderHistory: "تاریخچه سفارش‌ها",
  profileCart: "سبد خرید",
  wishlist: "علاقه‌مندی‌ها",
  accountSettings: "تنظیمات حساب",
  logout: "خروج از حساب",
  deleteAccount: "حذف حساب کاربری",
  memberSince: "عضو از:",
  userRole: "نقش کاربری:",
  defaultRole: "مشتری",
  saveChanges: "ذخیره تغییرات",
  cancel: "انصراف",
  currentPassword: "رمز عبور فعلی",
  newPassword: "رمز عبور جدید",
  confirmNewPassword: "تأیید رمز عبور جدید",
  passwordMismatch: "رمز عبور جدید و تأییدیه مطابقت ندارند.",
  passwordTooShort: "رمز عبور باید حداقل ۶ کاراکتر باشد.",
  profileUpdateSuccess: "اطلاعات پروفایل با موفقیت بروزرسانی شد.",
  passwordUpdateSuccess: "رمز عبور با موفقیت تغییر کرد.",
  addAddress: "افزودن آدرس جدید",
  editAddress: "ویرایش آدرس",
  deleteAddress: "حذف آدرس",
  setDefaultAddress: "تعیین به عنوان پیش‌فرض",
  defaultAddress: "پیش‌فرض",
  addressTitle: "عنوان آدرس (مثال: خانه، محل کار)",
  province: "استان",
  city: "شهر",
  noAddresses: "هنوز آدرسی ثبت نشده است.",
  noOrders: "هنوز سفارشی ثبت نشده است.",
  noWishlist: "لیست علاقه‌مندی‌ها خالی است.",
  orderDetails: "جزئیات سفارش",
  orderDate: "تاریخ سفارش:",
  orderStatusLabel: "وضعیت:",
  orderTotal: "مبلغ کل:",
  paymentStatusLabel: "وضعیت پرداخت:",
  statusPending: "در انتظار تأیید",
  statusCancelled: "لغو شده",
  paymentPaid: "پرداخت شده",
  paymentUnpaid: "پرداخت نشده",
  paymentRefunded: "بازگشت وجه",
  addToCartFromWishlist: "افزودن به سبد",
  removeFromWishlist: "حذف از علاقه‌مندی",
  confirmDeleteAccount:
    "آیا مطمئن هستید که می‌خواهید حساب کاربری خود را حذف کنید؟ این عمل غیرقابل بازگشت است.",
  confirmDeleteAddress: "آیا می‌خواهید این آدرس را حذف کنید؟",
  confirm: "تأیید",
  loginToViewProfile: "برای مشاهده پروفایل ابتدا وارد شوید.",
  goToLogin: "ورود به حساب",
  profileSidebar: "منوی پروفایل",
  items: "قلم",
};

const defaultTranslate = (key: string): string => translations[key] ?? key;

const LanguageContext = createContext<LanguageContextType>({
  dir: "rtl",
  t: defaultTranslate,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const t = useCallback((key: string): string => translations[key] ?? key, []);
  const value = useMemo<LanguageContextType>(() => ({ dir: "rtl", t }), [t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
