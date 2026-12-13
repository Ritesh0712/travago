import type { Metadata } from "next";
import { getPlatformSettings } from "@/lib/platform-settings";
import {
  LegalDocumentClient,
  type LegalSection,
} from "@/components/LegalDocumentClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions — Travago India",
  description:
    "Terms of Service governing Travago India accounts, creator shoots, trip packages, Razorpay escrow rules, cancellations, and intellectual property.",
};

export default async function TermsPage() {
  const settings = await getPlatformSettings();

  const sections: LegalSection[] = [
    {
      title: "1. Acceptance of Terms & Account Eligibility",
      titleHi: "1. शर्तों की स्वीकृति और पात्रता",
      paragraphs: [
        `By accessing or booking services through ${settings.platformName} ("Travago"), you agree to these Terms & Conditions. You must be at least 18 years old to create an account, hire creators, publish tours, or authorize payments.`,
        "Every public user account requires a valid 10-digit mobile number and accurate profile information. Creating fake profiles, impersonating another creator/operator, or bypassing platform safeguards may result in immediate suspension.",
      ],
      paragraphsHi: [
        `${settings.platformName} ("Travago") का उपयोग करने पर आप इन नियमों और शर्तों से सहमत होते हैं। अकाउंट बनाने या भुगतान करने के लिए आपकी आयु कम से कम 18 वर्ष होनी चाहिए।`,
        "प्रत्येक पब्लिक अकाउंट के लिए मान्य 10-अंकों का मोबाइल नंबर अनिवार्य है। फर्जी प्रोफ़ाइल बनाने या किसी की नकल करने पर अकाउंट निलंबित किया जा सकता है।",
      ],
    },
    {
      title: "2. Marketplace Bookings, Escrow & Fees",
      titleHi: "2. मार्केटप्लेस बुकिंग, एस्क्रो और शुल्क",
      paragraphs: [
        `Travago operates as a booking and discovery intermediary between travellers, independent travel creators, trip planners, and hospitality brands. Platform commission (${settings.commissionRate}%) and creator payouts (${settings.creatorEarningsRate}%) are displayed transparently alongside applicable taxes.`,
        `Payments processed through Razorpay / Travago Pay remain protected within our standard ${settings.escrowWindowHours}-hour deliverable review window so both parties have clear proof of service milestones.`,
      ],
      paragraphsHi: [
        `Travago यात्रियों, स्वतंत्र क्रिएटर्स, टूर प्लानर्स और ब्रांड्स के बीच एक मध्यस्थ मार्केटप्लेस है। प्लेटफॉर्म शुल्क (${settings.commissionRate}%) और क्रिएटर हिस्सा (${settings.creatorEarningsRate}%) स्पष्ट रूप से दिखाया जाता है।`,
        `Razorpay / Travago Pay के माध्यम से किए गए भुगतान हमारी ${settings.escrowWindowHours}-घंटे की एस्क्रो समीक्षा विंडो से सुरक्षित रहते हैं।`,
      ],
    },
    {
      title: "3. Multi-Day Trips, Cancellations & Safety Responsibility",
      titleHi: "3. बहु-दिवसीय यात्राएं, रद्दीकरण और सुरक्षा",
      paragraphs: [
        "Trip itineraries published on Travago are operated by verified independent planners and tour captains. Travellers must follow high-altitude acclimatization guidance, carry mandatory government IDs and state permits (such as Uttarakhand Yatra Registration or Ladakh Environment Receipts), and verify physical fitness before booking mountain treks.",
        "Cancellation or rescheduling requests due to weather roadblocks, natural calamities, or personal emergencies should be submitted promptly through your Booking Dashboard and Support Desk.",
      ],
      paragraphsHi: [
        "Travago पर प्रकाशित यात्राएं सत्यापित स्वतंत्र टूर प्लानर्स द्वारा संचालित होती हैं। यात्रियों को ऊंचाई से जुड़े सुरक्षा नियमों और सरकारी परमिट नियमों का पालन स्वयं सुनिश्चित करना होगा।",
        "मौसम या किसी आपात स्थिति में बुकिंग रद्द या बदलने के लिए तुरंत अपने डैशबोर्ड या सहायता केंद्र से संपर्क करें।",
      ],
    },
    {
      title: "4. Creator Deliverables, Drones & Intellectual Property",
      titleHi: "4. क्रिएटर डिलिवरेबल्स, ड्रोन नियम और कॉपीराइट",
      paragraphs: [
        "Creators retain authorship of original photography and footage while granting the booking client the agreed personal or commercial usage license specified in the campaign or service package. Drone operators must strictly comply with Indian DGCA DigitalSky regulations and local monument/forest restrictions.",
      ],
      paragraphsHi: [
        "क्रिएटर्स अपने मूल काम के कॉपीराइट रखते हैं और बुकिंग के अनुसार क्लाइंट को उपयोग का लाइसेंस प्रदान करते हैं। ड्रोन शूट के लिए भारत के DGCA DigitalSky नियमों का पालन अनिवार्य है।",
      ],
    },
    {
      title: "5. External Links, Affiliate Gear & Governing Law",
      titleHi: "5. बाहरी लिंक, एफिलिएट उत्पाद और न्याय क्षेत्र",
      paragraphs: [
        "Curated travel gear links on /shop direct you to third-party merchants (see our Affiliate Disclosure). Travago is not responsible for third-party store stock, shipping timelines, or merchant return policies.",
        "These Terms are governed by the laws of India, with exclusive jurisdiction of competent courts in Mumbai, Maharashtra.",
      ],
      paragraphsHi: [
        "/shop पर दिए गए लिंक बाहरी वेबसाइट्स पर ले जाते हैं; उनके स्टॉक या शिपिंग की जिम्मेदारी संबंधित विक्रेता की होती है।",
        "ये नियम भारतीय कानूनों के अधीन हैं और किसी भी विवाद का न्याय क्षेत्र मुंबई, महाराष्ट्र होगा।",
      ],
    },
  ];

  return (
    <LegalDocumentClient
      badge="Terms & Conditions"
      badgeHi="नियम और शर्तें"
      title="Terms & Conditions"
      titleHi="नियम और शर्तें (Terms & Conditions)"
      subtitle="Clear ground rules for travellers, creators, brands, and trip planners using the Travago India platform."
      subtitleHi="Travago India प्लेटफॉर्म का उपयोग करने वाले यात्रियों, क्रिएटर्स, ब्रांड्स और टूर प्लानर्स के लिए स्पष्ट नियम।"
      highlightNote="By signing in, submitting verification documents, or completing a checkout on Travago, you agree to abide by Indian digital commerce, DGCA drone safety, and fair marketplace conduct rules."
      highlightNoteHi="Travago पर साइन-इन या बुकिंग करने का अर्थ है कि आप भारतीय ई-कॉमर्स, सुरक्षा और निष्पक्ष मार्केटप्लेस नियमों से सहमत हैं।"
      sections={sections}
      supportEmail={settings.supportEmail}
      companyName={settings.platformName}
      headquarters={settings.headquarters}
    />
  );
}
