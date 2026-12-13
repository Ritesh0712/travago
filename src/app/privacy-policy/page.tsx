import type { Metadata } from "next";
import { getPlatformSettings } from "@/lib/platform-settings";
import {
  LegalDocumentClient,
  type LegalSection,
} from "@/components/LegalDocumentClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy — Travago India",
  description:
    "How Travago India collects, uses, secures, and protects personal data, mandatory mobile numbers, verification records, cookies, and advertising preferences.",
};

export default async function PrivacyPolicyPage() {
  const settings = await getPlatformSettings();

  const sections: LegalSection[] = [
    {
      title: "1. Information We Collect",
      titleHi: "1. हम कौन-सी जानकारी एकत्र करते हैं",
      paragraphs: [
        `When you create an account, submit a booking, apply as a partner, or contact ${settings.platformName}, we collect only the information needed to operate our travel marketplace safely and reliably.`,
      ],
      paragraphsHi: [
        `जब आप अकाउंट बनाते हैं, ट्रिप या क्रिएटर बुकिंग करते हैं, या ${settings.platformName} से संपर्क करते हैं, तो हम केवल सेवा संचालन के लिए आवश्यक जानकारी एकत्र करते हैं।`,
      ],
      bullets: [
        "Account & Profile Details: Full name, email address, mandatory 10-digit mobile number, city/state, bio, spoken languages, and profile photo.",
        "Verification Documents (Optional / Partner Accounts): ID type, masked/submitted verification details, and portfolio links submitted via /verify or partner onboarding.",
        "Booking & Transaction Records: Itinerary selections, booking notes, coupon codes, and payment reference IDs processed via Razorpay or Travago Pay.",
        "Technical & Preference Data: Session cookies (travago_session), language selection (EN / हिन्दी), and standard server logs for security and abuse prevention.",
      ],
      bulletsHi: [
        "अकाउंट व प्रोफ़ाइल विवरण: पूरा नाम, ईमेल पता, अनिवार्य 10-अंकों का मोबाइल नंबर, शहर/राज्य, बायो व प्रोफ़ाइल फोटो।",
        "सत्यापन दस्तावेज़ (पार्टनर अकाउंट्स के लिए): /verify या पार्टनर फॉर्म में जमा किए गए दस्तावेज़ और पोर्टफोलियो लिंक।",
        "बुकिंग व लेनदेन रिकॉर्ड: ट्रिप विवरण, बुकिंग नोट्स और Razorpay / Travago Pay ट्रांज़ैक्शन रेफरेंस ID।",
        "तकनीकी व वरीयता डेटा: सत्र कुकीज़ (travago_session), भाषा चयन (EN / हिन्दी) और सुरक्षा लॉग।",
      ],
    },
    {
      title: "2. How We Use Your Data",
      titleHi: "2. आपके डेटा का उपयोग कैसे किया जाता है",
      paragraphs: [
        "We use your information strictly to deliver requested services, safeguard marketplace bookings, prevent fraud, and improve travel discovery across India.",
      ],
      paragraphsHi: [
        "हम आपकी जानकारी का उपयोग केवल बुकिंग सेवाएं प्रदान करने, धोखाधड़ी रोकने और ट्रैवल अनुभव को बेहतर बनाने के लिए करते हैं।",
      ],
      bullets: [
        "Authenticate users securely using HTTP-only JWT session cookies and verified mobile numbers.",
        "Confirm trip itineraries, issue digital booking tickets, and coordinate deliverables between travellers, creators, brands, and planners.",
        "Comply with Indian tax, GST invoicing, and lawful regulatory obligations.",
      ],
      bulletsHi: [
        "HTTP-only JWT सेशन कुकीज़ और मोबाइल नंबर द्वारा सुरक्षित लॉगिन प्रदान करने के लिए।",
        "ट्रिप बुकिंग कन्फर्म करने, टिकट जारी करने और क्रिएटर डिलिवरेबल्स समन्वय के लिए।",
        "भारतीय कर (GST) और कानूनी अनुपालन पूरा करने के लिए।",
      ],
    },
    {
      title: "3. Cookies, Analytics & Advertising Partners (Google AdSense)",
      titleHi: "3. कुकीज़, एनालिटिक्स और विज्ञापन भागीदार (Google AdSense)",
      paragraphs: [
        "Travago uses essential cookies to keep you signed in and remember your preferred language. In addition, third-party vendors, including Google, may use cookies to serve ads based on a user's prior visits to this website or other websites.",
        "Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to Travago and/or other sites on the Internet. Users may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or by visiting www.aboutads.info.",
      ],
      paragraphsHi: [
        "Travago लॉगिन बनाए रखने और भाषा की पसंद याद रखने के लिए आवश्यक कुकीज़ का उपयोग करता है। इसके अतिरिक्त, Google सहित थर्ड-पार्टी विक्रेता उपयोगकर्ता की पिछली विज़िट के आधार पर विज्ञापन दिखाने के लिए कुकीज़ का उपयोग कर सकते हैं।",
        "उपयोगकर्ता Google Ads Settings (https://adssettings.google.com) या www.aboutads.info पर जाकर पर्सनलाइज्ड विज्ञापन बंद (opt-out) कर सकते हैं।",
      ],
    },
    {
      title: "4. Payments & Third-Party Service Providers",
      titleHi: "4. भुगतान व थर्ड-पार्टी सेवा प्रदाता",
      paragraphs: [
        "Card numbers, UPI PINs, and netbanking passwords are never stored on Travago servers. Payments are handled securely by Razorpay in accordance with PCI-DSS standards. Database and file infrastructure are hosted securely on cloud PostgreSQL and Vercel serverless platforms.",
      ],
      paragraphsHi: [
        "कार्ड नंबर, UPI पिन या नेटबैंकिंग पासवर्ड Travago के सर्वर पर कभी सेव नहीं किए जाते। भुगतान Razorpay द्वारा PCI-DSS मानकों के अनुसार सुरक्षित रूप से प्रोसेस होते हैं।",
      ],
    },
    {
      title: "5. Data Retention, Security & Your Rights",
      titleHi: "5. डेटा सुरक्षा और आपके अधिकार",
      paragraphs: [
        "Passwords are hashed with bcrypt before storage, and admin endpoints require multi-factor passkey verification. You can review or update your profile details anytime from /profile.",
        `To request data export, correction, or account deletion, email ${settings.supportEmail} with your registered mobile/email address. Verified deletion requests are processed within 7–15 business days.`,
      ],
      paragraphsHi: [
        "पासवर्ड स्टोरेज से पहले bcrypt से एन्क्रिप्ट किए जाते हैं। आप /profile पेज से कभी भी अपनी प्रोफ़ाइल जानकारी अपडेट कर सकते हैं।",
        `डेटा हटाने या संशोधन के अनुरोध के लिए अपने पंजीकृत ईमेल/मोबाइल के साथ ${settings.supportEmail} पर लिखें।`,
      ],
    },
  ];

  return (
    <LegalDocumentClient
      badge="Privacy Policy"
      badgeHi="गोपनीयता नीति"
      title="Privacy Policy"
      titleHi="गोपनीयता नीति (Privacy Policy)"
      subtitle="Transparent explanation of how Travago India collects, protects, and respects your personal and booking data."
      subtitleHi="Travago India द्वारा आपके व्यक्तिगत व बुकिंग डेटा को सुरक्षित रखने और उपयोग करने की पारदर्शी नीति।"
      highlightNote="Travago does not sell your personal phone number, email address, or verification documents to third-party data brokers."
      highlightNoteHi="Travago आपका व्यक्तिगत मोबाइल नंबर, ईमेल या सत्यापन दस्तावेज़ किसी भी डेटा ब्रोकर को नहीं बेचता।"
      sections={sections}
      supportEmail={settings.supportEmail}
      companyName={settings.platformName}
      headquarters={settings.headquarters}
    />
  );
}
