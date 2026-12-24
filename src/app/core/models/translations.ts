
export const translations = {
  en: {
    // Navigation
    home: 'Home',
    books: 'Books',
    categories: 'Categories',
    about: 'About Us',
    contact: 'Contact Us',
    faq: 'FAQ',

    // Account
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    myProfile: 'My Profile',
    myOrders: 'My Orders',

    // Shopping
    wishlist: 'Wishlist',
    cart: 'Cart',
    checkout: 'Checkout',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    viewDetails: 'View Details',
    remove: 'Remove',
    quantity: 'Quantity',
    total: 'Total',
    price: 'Price',

    // Search
    search: 'Search',
    searchBooks: 'Search books...',
    filter: 'Filter',
    sortBy: 'Sort By',

    // Home
    welcome: 'Welcome to NBM Book Mart',
    exploreBooks: 'Explore Books',
    featuredBooks: 'Featured Books',
    popularBooks: 'Popular Books',
    newArrivals: 'New Arrivals',
    bestSelling: 'Best Selling Books',

    // Book
    bookDetails: 'Book Details',
    author: 'Author',
    publisher: 'Publisher',
    description: 'Description',
    availability: 'Availability',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',

    // Orders
    orderHistory: 'Order History',
    orderDetails: 'Order Details',
    orderStatus: 'Order Status',
    orderDate: 'Order Date',

    // General
    loading: 'Loading...',
    noData: 'No data available',
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    confirm: 'Confirm',
    continueShopping: 'Continue Shopping',
    language: 'Language',
    theme: 'Theme',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',

    // Footer
    quickLinks: 'Quick Links',
    customerService: 'Customer Service',
    followUs: 'Follow Us',
    allRightsReserved: 'All Rights Reserved'
  },

  bn: {
    // Navigation
    home: 'হোম',
    books: 'বইসমূহ',
    categories: 'বিভাগসমূহ',
    about: 'আমাদের সম্পর্কে',
    contact: 'যোগাযোগ',
    faq: 'সাধারণ প্রশ্ন',

    // Account
    login: 'লগইন',
    register: 'নিবন্ধন',
    logout: 'লগআউট',
    myProfile: 'আমার প্রোফাইল',
    myOrders: 'আমার অর্ডার',

    // Shopping
    wishlist: 'পছন্দের তালিকা',
    cart: 'কার্ট',
    checkout: 'চেকআউট',
    addToCart: 'কার্টে যোগ করুন',
    buyNow: 'এখনই কিনুন',
    viewDetails: 'বিস্তারিত দেখুন',
    remove: 'সরিয়ে ফেলুন',
    quantity: 'পরিমাণ',
    total: 'সর্বমোট',
    price: 'মূল্য',

    // Search
    search: 'খুঁজুন',
    searchBooks: 'বই খুঁজুন...',
    filter: 'ফিল্টার',
    sortBy: 'সাজান',

    // Home
    welcome: 'NBM Book Mart-এ স্বাগতম',
    exploreBooks: 'বই দেখুন',
    featuredBooks: 'বিশেষ বইসমূহ',
    popularBooks: 'জনপ্রিয় বই',
    newArrivals: 'নতুন বই',
    bestSelling: 'সর্বাধিক বিক্রিত বই',

    // Book
    bookDetails: 'বইয়ের বিবরণ',
    author: 'লেখক',
    publisher: 'প্রকাশক',
    description: 'বিবরণ',
    availability: 'প্রাপ্যতা',
    inStock: 'স্টকে আছে',
    outOfStock: 'স্টকে নেই',

    // Orders
    orderHistory: 'অর্ডারের ইতিহাস',
    orderDetails: 'অর্ডারের বিবরণ',
    orderStatus: 'অর্ডারের অবস্থা',
    orderDate: 'অর্ডারের তারিখ',

    // General
    loading: 'লোড হচ্ছে...',
    noData: 'কোনো তথ্য পাওয়া যায়নি',
    submit: 'জমা দিন',
    cancel: 'বাতিল',
    save: 'সংরক্ষণ করুন',
    edit: 'সম্পাদনা',
    delete: 'মুছে ফেলুন',
    confirm: 'নিশ্চিত করুন',
    continueShopping: 'কেনাকাটা চালিয়ে যান',
    language: 'ভাষা',
    theme: 'থিম',
    lightMode: 'লাইট মোড',
    darkMode: 'ডার্ক মোড',

    // Footer
    quickLinks: 'গুরুত্বপূর্ণ লিংক',
    customerService: 'গ্রাহক সেবা',
    followUs: 'আমাদের অনুসরণ করুন',
    allRightsReserved: 'সর্বস্বত্ব সংরক্ষিত'
  }
};

export type TranslationKey = keyof typeof translations.en;
export type LanguageCode = keyof typeof translations;
