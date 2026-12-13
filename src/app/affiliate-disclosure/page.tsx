import type { Metadata } from "next";
import { getPlatformSettings } from "@/lib/platform-settings";
import {
  LegalDocumentClient,
  type LegalSection,
} from "@/components/LegalDocumentClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Affiliate Disclosure — Travago India",
  description:
    "Full transparency regarding affiliate gear links on Travago Travel Shop (/shop) and editorial travel guides.",
};

export default async function AffiliateDisclosurePage() {
  const settings = await getPlatformSettings();

  const sections: LegalSection[] = [
    {
      title: "1. How Affiliate Links Work on Travago",
      titleHi: "1. Travago पर एफिलिएट लिंक कैसे काम करते हैं",
      paragraphs: [
        "Several product recommendations in our Travel Gear Shop (/shop) and inside our packing checklists link to third-party online retailers such as Amazon India (amazon.in) and partner outdoor brands.",
        "When you click one of these outbound retailer links and make a qualifying purchase, Travago may earn a small affiliate referral commission at zero additional cost to you. The price you pay on the retailer's site remains identical whether you arrive via Travago or directly.",
      ],
      paragraphsHi: [
        "हमारे ट्रैवल गियर शॉप (/shop) और पैकिंग गाइड्स में दिए गए कुछ प्रोडक्ट लिंक Amazon India (amazon.in) या पार्टनर स्टोर्स पर ले जाते हैं।",
        "जब आप इन लिंक से कोई सामान खरीदते हैं, तो Travago को एक छोटा रेफरल कमीशन मिल सकता है — लेकिन इससे आपकी कीमत में कोई अतिरिक्त बढ़ोतरी नहीं होती।",
      ],
    },
    {
      title: "2. Editorial Independence & Gear Selection Standards",
      titleHi: "2. संपादकीय स्वतंत्रता और गियर चयन मानक",
      paragraphs: [
        "Affiliate commissions help fund free, original destination field guides and community tools on Travago—they never buy positive write-ups.",
      ],
      paragraphsHi: [
        "एफिलिएट आय से हमारे मुफ्त ट्रैवल गाइड्स और प्लेटफॉर्म का संचालन होता है, लेकिन कोई भी कंपनी पैसे देकर सकारात्मक समीक्षा नहीं खरीद सकती।",
      ],
      bullets: [
        "We highlight practical essentials suited for Indian conditions (cabin-size backpacks for railways/flights, high-grip trekking footwear for monsoon & Himalayas, DGCA-compliant power banks, and insulated steel flasks).",
        "Listed prices shown on Travago (₹ INR) are indicative approximations; final prices, discounts, warranty, and stock availability are set solely by the external merchant at checkout.",
        "All returns, exchanges, and warranty claims for physical products bought via outbound links are handled directly by the respective merchant.",
      ],
      bulletsHi: [
        "हम केवल भारतीय यात्रा परिस्थितियों के अनुकूल व्यावहारिक सामान (जैसे केबिन बैकपैक, ट्रैकिंग शूज, पावर बैंक) ही चुनते हैं।",
        "Travago पर दिखाई गई ₹ कीमत केवल अनुमानित संदर्भ के लिए है; अंतिम कीमत व स्टॉक बाहरी स्टोर पर ही तय होते हैं।",
        "प्रोडक्ट की डिलीवरी, रिटर्न और वारंटी की जिम्मेदारी संबंधित विक्रेता की होती है।",
      ],
    },
    {
      title: "3. Sponsored Brand Trips & Creator Collaborations",
      titleHi: "3. स्पॉन्सर्ड ब्रांड ट्रिप्स और क्रिएटर सहयोग",
      paragraphs: [
        "Alongside affiliate gear links, Travago hosts clearly labeled Brand Campaigns (/campaigns) and Sponsored Resort Trips (/sponsored-trips). Any paid stay or brand partnership is always disclosed transparently inside its campaign brief.",
      ],
      paragraphsHi: [
        "एफिलिएट गियर के अलावा, Travago पर ब्रांड अभियान (/campaigns) और स्पॉन्सर्ड ट्रिप्स (/sponsored-trips) स्पष्ट लेबल के साथ दिखाए जाते हैं।",
      ],
    },
  ];

  return (
    <LegalDocumentClient
      badge="Affiliate Disclosure"
      badgeHi="एफिलिएट प्रकटीकरण"
      title="Affiliate Disclosure"
      titleHi="एफिलिएट प्रकटीकरण (Affiliate Disclosure)"
      subtitle="Our commitment to honesty and full transparency on recommended travel gear and outbound partner links."
      subtitleHi="यात्रा गियर अनुशंसाओं और बाहरी पार्टनर लिंक्स के प्रति हमारी पूर्ण पारदर्शिता।"
      highlightNote="Transparency Promise: Some links in our Travel Gear Shop (/shop) and Packing Guides are affiliate links. If you purchase through them, Travago may earn a commission at no extra cost to you."
      highlightNoteHi="पारदर्शिता वादा: हमारे शॉप (/shop) व पैकिंग गाइड्स के कुछ लिंक एफिलिएट लिंक हैं। इनसे खरीदारी करने पर आपको कोई अतिरिक्त शुल्क नहीं देना होता, जबकि Travago को छोटा कमीशन मिल सकता है।"
      sections={sections}
      supportEmail={settings.supportEmail}
      companyName={settings.platformName}
      headquarters={settings.headquarters}
    />
  );
}
