export type Language = "en" | "hi";

export interface TranslationDictionary {
  [key: string]: {
    en: string;
    hi: string;
  };
}

export const translations: TranslationDictionary = {
  // Navigation
  "nav.discover": { en: "Discover", hi: "खोजें" },
  "nav.trips": { en: "Trips & Yatras", hi: "यात्राएं व टूर" },
  "nav.creators": { en: "Creators", hi: "क्रिएटर्स" },
  "nav.campaigns": { en: "Campaigns", hi: "अभियान" },
  "nav.shop": { en: "Shop Gear", hi: "शॉप" },
  "nav.bookings": { en: "Bookings", hi: "मेरी बुकिंग" },
  "nav.admin": { en: "Admin", hi: "एडमिन" },
  "nav.login": { en: "Login / Signup", hi: "लॉगिन / साइन अप" },
  "nav.logout": { en: "Logout", hi: "लॉगआउट" },
  "nav.creatorStudio": { en: "Creator Studio", hi: "क्रिएटर स्टूडियो" },
  "nav.brandDashboard": { en: "Brand Dashboard", hi: "ब्रांड डैशबोर्ड" },
  "nav.searchPlaceholder": { en: "Search destinations, creators, trips...", hi: "स्थान, क्रिएटर्स, यात्राएं खोजें..." },

  // Hero & Homepage
  "hero.title": { en: "Discover India Through Verified Travel Creators", hi: "सत्यापित ट्रैवल क्रिएटर्स के संग भारत को जानें" },
  "hero.subtitle": { en: "Book certified travel photographers, drone videographers & curated multi-day circuit yatras across all 36 Indian states.", hi: "सभी 36 राज्यों में प्रमाणित फोटोग्राफर, ड्रोन वीडियोग्राफर और बहु-दिवसीय यात्रा सर्किट बुक करें।" },
  "hero.searchButton": { en: "Explore India", hi: "भारत घूमें" },
  "hero.trending": { en: "Trending Destinations", hi: "लोकप्रिय गंतव्य" },

  // Trips & Yatras
  "trips.allStates": { en: "All 36 States & UTs", hi: "सभी 36 राज्य और केंद्रशासित प्रदेश" },
  "trips.anyDuration": { en: "Any Duration", hi: "कोई भी अवधि" },
  "trips.days": { en: "Days", hi: "दिन" },
  "trips.nights": { en: "Nights", hi: "रातें" },
  "trips.bookNow": { en: "Book Yatra Now", hi: "अभी यात्रा बुक करें" },
  "trips.viewDetails": { en: "View Details & Itinerary", hi: "विवरण और कार्ययोजना देखें" },
  "trips.mapView": { en: "India Map View", hi: "भारत मानचित्र देखें" },
  "trips.gridView": { en: "Grid View", hi: "ग्रिड सूची" },
  "trips.gstIncluded": { en: "All Taxes & GST Included", hi: "सभी कर और जीएसटी शामिल" },

  // Creators Marketplace
  "creators.hire": { en: "Hire Creator", hi: "क्रिएटर को हायर करें" },
  "creators.chat": { en: "Chat", hi: "बातचीत करें" },
  "creators.startingFrom": { en: "Starting from", hi: "न्यूनतम शुल्क" },
  "creators.watchReels": { en: "Watch Reels", hi: "रील्स देखें" },
  "creators.verified": { en: "Verified Creator", hi: "सत्यापित क्रिएटर" },
  "creators.reviews": { en: "Client Reviews", hi: "ग्राहकों की समीक्षाएं" },
  "creators.services": { en: "Packages & Deliverables", hi: "पैकेज और सेवाएं" },
  "creators.allCategories": { en: "All Specializations", hi: "सभी विशेषज्ञताएं" },

  // Checkout, Coupons & Invoices
  "checkout.couponCode": { en: "Promo / Discount Code", hi: "प्रोमो / कूपन कोड" },
  "checkout.apply": { en: "Apply", hi: "लागू करें" },
  "checkout.discount": { en: "Coupon Discount", hi: "कूपन छूट" },
  "checkout.totalPayable": { en: "Total Payable", hi: "कुल देय राशि" },
  "checkout.payNow": { en: "Pay with Razorpay (UPI, Cards & NetBanking)", hi: "Razorpay द्वारा भुगतान करें (UPI, कार्ड)" },
  "checkout.secureEscrow": { en: "100% Escrow Protected Booking", hi: "100% सुरक्षित एस्क्रो बुकिंग" },
  "invoice.downloadTicket": { en: "Download PDF Ticket & GST Invoice", hi: "पीडीएफ टिकट व जीएसटी चालान डाउनलोड करें" },
  "invoice.printTicket": { en: "Print Boarding Pass", hi: "बोर्डिंग पास प्रिंट करें" },
  "invoice.verifiedQR": { en: "Scan QR for Official Verification", hi: "सत्यापन हेतु क्यूआर स्कैन करें" },

  // Common UI
  "common.save": { en: "Save Changes", hi: "परिवर्तन सहेजें" },
  "common.cancel": { en: "Cancel", hi: "रद्द करें" },
  "common.close": { en: "Close", hi: "बंद करें" },
  "common.loading": { en: "Loading...", hi: "लोड हो रहा है..." },
  "common.active": { en: "Active", hi: "सक्रिय" },
  "common.paused": { en: "Paused", hi: "रोका गया" },
  "common.language": { en: "Language", hi: "भाषा" },
};

export function getTranslation(key: string, lang: Language, fallback?: string): string {
  const item = translations[key];
  if (!item) return fallback || key;
  return item[lang] || item.en || fallback || key;
}
