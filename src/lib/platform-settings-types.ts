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
  instagramUrl: string;
  youtubeUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  whatsappUrl: string;
  copyrightText: string;
  currency: string;
  topDestinationsMode: "auto" | "manual";
  topDestinations: string[];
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
  instagramUrl: "https://instagram.com/travago.india",
  youtubeUrl: "https://youtube.com/@travago-india",
  twitterUrl: "https://x.com/travago_india",
  linkedinUrl: "https://linkedin.com/company/travago-india",
  facebookUrl: "https://facebook.com/travago.india",
  whatsappUrl: "https://wa.me/912248903100",
  copyrightText: "Travago India Technologies Pvt. Ltd. All rights reserved.",
  currency: "INR (₹)",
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
  updatedAt: new Date().toISOString(),
};
