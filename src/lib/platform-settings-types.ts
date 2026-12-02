export interface PlatformSettings {
  platformName: string;
  commissionRate: number;
  creatorEarningsRate: number;
  escrowWindowHours: number;
  paymentGatewayProvider: string;
  gstin: string;
  headquarters: string;
  supportEmail: string;
  supportPhone: string;
  touristHelpline: string;
  emergencyHelpline: string;
  railwayHelpline: string;
  footerDescription: string;
  footerDescriptionHi: string;
  instagramUrl: string;
  youtubeUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  whatsappUrl: string;
  copyrightText: string;
  currency: string;
  tripGstRate: number;
  creatorGstRate: number;
  topDestinationsMode: "auto" | "manual";
  topDestinations: string[];
  trendingSearchItems: Array<{ name: string; type: string; href: string }>;
  stateOverrides: Record<
    string,
    { image?: string; hubs?: string; highlight?: string; bestSeason?: string }
  >;
  announcementEnabled: boolean;
  announcementText: string;
  announcementTextHi: string;
  announcementLink: string;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  updatedAt?: string;
}

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettings = {
  platformName: "Travago India Technologies Pvt Ltd",
  commissionRate: 10.0,
  creatorEarningsRate: 90.0,
  escrowWindowHours: 48,
  paymentGatewayProvider: "Razorpay Gateway (UPI, Cards & NetBanking)",
  gstin: "27AABCT4920K1Z4",
  headquarters: "402 Horizon Chambers, Nariman Point, Mumbai, MH 400021",
  supportEmail: "support@travago.in",
  supportPhone: "+91 22 4890 3100 (Mon–Sat, 9:00 AM – 8:00 PM IST)",
  touristHelpline: "1363 / 1800-11-1363 (Ministry of Tourism)",
  emergencyHelpline: "Dial 112 (Police / Medical / Fire)",
  railwayHelpline: "Dial 139 (IRCTC / RailMadad)",
  footerDescription:
    "India's premier marketplace for booking verified travel photographers, drone videographers, multi-day yatra circuits, and sponsored brand campaigns.",
  footerDescriptionHi:
    "भारत का प्रमुख ट्रैवल क्रिएटर मार्केटप्लेस और सत्यापित बहु-दिवसीय यात्रा प्लेटफॉर्म। सभी 36 राज्यों और केंद्रशासित प्रदेशों में फोटोग्राफर्स, ड्रोन पायलट्स और टूर पैकेज बुक करें।",
  instagramUrl: "https://instagram.com/travago.india",
  youtubeUrl: "https://youtube.com/@travago-india",
  twitterUrl: "https://x.com/travago_india",
  linkedinUrl: "https://linkedin.com/company/travago-india",
  facebookUrl: "https://facebook.com/travago.india",
  whatsappUrl: "https://wa.me/912248903100",
  copyrightText: "Travago India Technologies Pvt. Ltd. All rights reserved.",
  currency: "INR (₹)",
  tripGstRate: 5,
  creatorGstRate: 18,
  topDestinationsMode: "auto",
  topDestinations: [
    "Rajasthan",
    "Kerala",
    "Uttarakhand",
    "Ladakh (UT)",
    "Himachal Pradesh",
    "Goa",
    "Meghalaya",
    "Uttar Pradesh",
  ],
  trendingSearchItems: [
    { name: "Kedarnath Yatra", type: "Trip Circuit", href: "/trips?q=Kedarnath" },
    { name: "Goa Creators", type: "Creators & Reels", href: "/creators?state=Goa" },
    { name: "Spiti Valley 4x4", type: "Expedition", href: "/trips?q=Spiti" },
    { name: "Jaipur Heritage", type: "Creators & Shoots", href: "/creators?city=Jaipur" },
    { name: "Kerala Stays", type: "Sponsored Trips", href: "/sponsored-trips" },
    { name: "Himachal Creators", type: "Drone & Film", href: "/creators?state=Himachal%20Pradesh" },
  ],
  stateOverrides: {},
  announcementEnabled: false,
  announcementText: "Festive India Yatra Circuits Open • Zero Convenience Fee on Razorpay UPI",
  announcementTextHi: "त्योहारी भारत यात्रा बुकिंग शुरू • Razorpay UPI पर जीरो कन्वीनियंस शुल्क",
  announcementLink: "/trips",
  maintenanceMode: false,
  maintenanceMessage:
    "Travago India is undergoing a quick scheduled upgrade. We will be back online shortly!",
  updatedAt: new Date().toISOString(),
};
