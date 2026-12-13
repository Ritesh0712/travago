export interface GuideSectionBlock {
  heading: string;
  headingHi: string;
  paragraphs: string[];
  paragraphsHi: string[];
  bullets?: string[];
  bulletsHi?: string[];
}

export interface TravelGuideArticle {
  slug: string;
  title: string;
  titleHi: string;
  category: "Pilgrimage & Yatra" | "Road Trips" | "Northeast & Nature" | "Creator Playbook" | "Packing & Safety";
  categoryHi: string;
  region: string;
  regionHi: string;
  bestSeason: string;
  bestSeasonHi: string;
  readTime: string;
  updatedAt: string;
  author: string;
  coverImage: string;
  summary: string;
  summaryHi: string;
  quickFacts: Array<{ label: string; labelHi: string; value: string; valueHi: string }>;
  sections: GuideSectionBlock[];
  recommendedHref: string;
  recommendedCta: string;
  recommendedCtaHi: string;
}

export const ORIGINAL_TRAVEL_GUIDES: TravelGuideArticle[] = [
  {
    slug: "kedarnath-yatra-complete-planning-guide",
    title: "Kedarnath Yatra 2026: Complete Route, Registration, Trek Prep & Budget Guide",
    titleHi: "केदारनाथ यात्रा 2026: रूट, रजिस्ट्रेशन, पैकिंग और बजट की पूरी गाइड",
    category: "Pilgrimage & Yatra",
    categoryHi: "तीर्थ व यात्रा गाइड",
    region: "Uttarakhand (Garhwal Himalayas)",
    regionHi: "उत्तराखंड (गढ़वाल हिमालय)",
    bestSeason: "May – June & Sept – Oct",
    bestSeasonHi: "मई – जून व सितंबर – अक्टूबर",
    readTime: "7 min read",
    updatedAt: "December 2026",
    author: "Travago Editorial Desk • Uttarakhand Field Team",
    coverImage:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1400&q=80",
    summary:
      "Everything pilgrims and mountain travellers need before starting from Haridwar or Rishikesh—covering mandatory Uttarakhand registration, Gaurikund-to-Kedarnath 16 km trek pacing, weather layering, and realistic 5-day cost estimates.",
    summaryHi:
      "हरिद्वार या ऋषिकेश से यात्रा शुरू करने से पहले आवश्यक उत्तराखंड पंजीकरण, गौरीकुंड से 16 किमी पैदल ट्रैक की तैयारी, मौसम के अनुसार कपड़ों और 5-दिन के वास्तविक खर्च की पूरी जानकारी।",
    quickFacts: [
      { label: "Base Hubs", labelHi: "मुख्य पड़ाव", value: "Haridwar / Rishikesh → Sonprayag", valueHi: "हरिद्वार / ऋषिकेश → सोनप्रयाग" },
      { label: "Trek Distance", labelHi: "ट्रैक दूरी", value: "16 km one-way from Gaurikund", valueHi: "गौरीकुंड से 16 किमी एक तरफ" },
      { label: "Altitude", labelHi: "ऊंचाई", value: "3,583 m (11,755 ft)", valueHi: "3,583 मीटर (11,755 फीट)" },
      { label: "Ideal Duration", labelHi: "उपयुक्त अवधि", value: "5 Days / 4 Nights", valueHi: "5 दिन / 4 रात" },
    ],
    sections: [
      {
        heading: "1. Mandatory Registration & Best Travel Window",
        headingHi: "1. अनिवार्य यात्रा पंजीकरण और सही समय",
        paragraphs: [
          "Every traveller heading to Kedarnath must complete Uttarakhand Tourism's free Yatra Registration (online portal or WhatsApp/toll-free kiosks at Haridwar, Rishikesh, and Sonprayag) before crossing the Sonprayag checkpoint. Carry a printed QR pass as well as an offline PDF copy on your phone, because mobile signal fluctuates sharply above Sitapur and Lincholi.",
          "May to mid-June delivers clearer skies and crisp morning views of Kedarnath dome, while July–August monsoon carries landslide risks along Rudraprayag–Guptkashi valleys. Post-monsoon mid-September through late October offers emerald meadows, crisp autumn visibility, and noticeably calmer temple queues.",
        ],
        paragraphsHi: [
          "केदारनाथ जाने वाले हर यात्री के लिए उत्तराखंड पर्यटन का मुफ्त यात्रा पंजीकरण (ऑनलाइन पोर्टल या हरिद्वार, ऋषिकेश व सोनप्रयाग काउंटर से) अनिवार्य है। सोनप्रयाग चेकपोस्ट पर डिजिटल QR पास या प्रिंटेड कॉपी दिखानी होती है, क्योंकि लिंचोली के ऊपर नेटवर्क कमजोर रहता है।",
          "मई से मध्य जून तक मौसम साफ और सुहावना रहता है, जबकि जुलाई–अगस्त के मानसून में भूस्खलन का जोखिम अधिक रहता है। मानसून के बाद मध्य सितंबर से अक्टूबर के अंत तक भीड़ कम और पहाड़ों का दृश्य सबसे साफ मिलता है।",
        ],
      },
      {
        heading: "2. Day-by-Day Pacing & Altitude Acclimatization",
        headingHi: "2. दिन-वार रूट और ऊंचाई के अनुसार तैयारी",
        paragraphs: [
          "Avoid rushing straight from Rishikesh to Kedarnath summit on Day 1. Breaking the road drive at Guptkashi, Phata, or Sitapur gives your body one sleep cycle at ~1,300–1,800 m before ascending to 3,583 m. Start the Gaurikund shuttle by 5:00 AM so you cross Jungle Chatti and Bheembali before midday sun or afternoon mountain fog.",
        ],
        paragraphsHi: [
          "पहले दिन ऋषिकेश से सीधे ऊपर चढ़ने की जल्दबाजी न करें। गुप्तकाशी, फाटा या सीतापुर में एक रात रुकने से शरीर ऊंचाई के अनुकूल ढल जाता है। सुबह 5:00 बजे गौरीकुंड से ट्रैक शुरू करें ताकि दोपहर से पहले लिंचोली पार कर सकें।",
        ],
        bullets: [
          "Day 1: Rishikesh / Haridwar → Devprayag Sangam → Guptkashi or Sitapur (overnight rest)",
          "Day 2: Sonprayag shuttle → Gaurikund → 16 km uphill trek via Bhimbali & Lincholi → Base Camp",
          "Day 3: Early Abhishek Darshan, Bhairavnath hike, and controlled descent to Sonprayag",
          "Day 4–5: Optional Chopta–Tungnath detour before returning to Rishikesh Ganga Aarti",
        ],
        bulletsHi: [
          "दिन 1: ऋषिकेश / हरिद्वार → देवप्रयाग संगम → गुप्तकाशी या सीतापुर में विश्राम",
          "दिन 2: सोनप्रयाग शटल → गौरीकुंड → भीमबली व लिंचोली होकर 16 किमी ट्रैक",
          "दिन 3: प्रातः अभिषेक दर्शन, भैरवनाथ मंदिर व सोनप्रयाग वापसी",
          "दिन 4–5: चोपता–तुंगनाथ भ्रमण और ऋषिकेश त्रिवेणी घाट गंगा आरती",
        ],
      },
      {
        heading: "3. Packing Essentials & Practical Field Tips",
        headingHi: "3. जरूरी सामान और व्यावहारिक सुझाव",
        paragraphs: [
          "Temperature near Kedarnath Temple frequently drops near 0°C–4°C after sunset even in May. Pack in thin breathable layers rather than a single bulky sweater so you don't overheat during the steep climb between Bheembali and Lincholi.",
        ],
        paragraphsHi: [
          "मई–जून में भी केदारनाथ मंदिर के पास शाम ढलते ही तापमान 0°C से 4°C तक गिर जाता है। एक भारी जैकेट के बजाय हल्की लेयरिंग वाले कपड़े रखें ताकि चढ़ाई के समय पसीने और ठंड से बचाव हो सके।",
        ],
        bullets: [
          "Waterproof high-grip trekking shoes with ankle support (avoid flat sneakers)",
          "Poncho/raincoat, fleece mid-layer, windproof jacket, thermal inner, and woollen cap",
          "20,000mAh power bank (cold drains phone batteries quickly) + offline Aadhaar copy",
          "Cash in smaller denominations (₹100/₹200) — UPI often stalls during peak congestion",
        ],
        bulletsHi: [
          "मजबूत ग्रिप और टखने के सपोर्ट वाले वाटरप्रूफ ट्रैकिंग शूज",
          "रेन पोंचो, फ्लीस लेयर, विंडप्रूफ जैकेट, थर्मल और ऊनी टोपी",
          "20,000mAh पावर बैंक और ऑफलाइन आधार कार्ड की कॉपी",
          "छोटे नोटों में पर्याप्त कैश (₹100/₹200) क्योंकि ऊपर नेटवर्क कमजोर होने से UPI रुक सकता है",
        ],
      },
    ],
    recommendedHref: "/trips",
    recommendedCta: "Explore Verified Kedarnath & Himalayan Trips",
    recommendedCtaHi: "सत्यापित केदारनाथ व हिमालय ट्रिप्स देखें",
  },
  {
    slug: "spiti-valley-road-trip-shimla-vs-manali-route",
    title: "Spiti Valley Circuit: Shimla vs Manali Route, AMS Safety & Fuel Planning",
    titleHi: "स्पीति वैली रोड ट्रिप: शिमला बनाम मनाली रूट, AMS सुरक्षा व फ्यूल प्लानिंग",
    category: "Road Trips",
    categoryHi: "रोड ट्रिप गाइड",
    region: "Himachal Pradesh",
    regionHi: "हिमाचल प्रदेश",
    bestSeason: "May – October (Shimla route open longer)",
    bestSeasonHi: "मई – अक्टूबर (शिमला रूट अधिक समय खुला रहता है)",
    readTime: "8 min read",
    updatedAt: "December 2026",
    author: "Travago Editorial Desk • Trans-Himalayan Route Log",
    coverImage:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=80",
    summary:
      "Choosing the right direction around the Spiti loop prevents altitude sickness. Compare the gradual Shimla–Kinnaur–Kaza climb against the dramatic Manali–Atal Tunnel–Kunzum La approach, plus Kaza fuel and homestay etiquette.",
    summaryHi:
      "स्पीति सर्किट में सही दिशा चुनने से हाई-ऑल्टिट्यूड सिकनेस (AMS) से बचा जा सकता है। शिमला–किन्नौर रूट और मनाली–कुंजुम ला रूट की तुलना, काज़ा पेट्रोल पंप टिप्स और होमस्टे गाइड जानें।",
    quickFacts: [
      { label: "Highest Villages", labelHi: "सबसे ऊंचे गांव", value: "Komik (4,587 m) & Hikkim (4,440 m)", valueHi: "कोमिक (4,587 मी) व हिक्किम (4,440 मी)" },
      { label: "Safest Ascent", labelHi: "सबसे सुरक्षित रूट", value: "Shimla → Sangla → Tabo → Kaza", valueHi: "शिमला → सांगला → ताबो → काज़ा" },
      { label: "Main Fuel Stop", labelHi: "मुख्य पेट्रोल पंप", value: "Kaza (world's highest retail pump)", valueHi: "काज़ा व रिकांग पियो" },
      { label: "Duration", labelHi: "सुझाई गई अवधि", value: "6 to 8 Days", valueHi: "6 से 8 दिन" },
    ],
    sections: [
      {
        heading: "1. Shimla–Kinnaur vs Manali–Kunzum: Which Direction Should You Choose?",
        headingHi: "1. शिमला–किन्नौर या मनाली–कुंजुम: कौन सा रास्ता बेहतर है?",
        paragraphs: [
          "If this is your first high-altitude expedition, enter Spiti via Shimla, Narkanda, Sangla/Kalpa, Nako, and Tabo. Elevation climbs gradually over three days, giving red blood cells time to adjust before reaching Kaza (3,800 m) and Kibber/Langza (4,400 m+).",
          "Entering directly from Manali via Atal Tunnel and Kunzum La (4,551 m) is shorter and visually dramatic, yet jumps abruptly by over 2,000 meters in a single afternoon—increasing headache and nausea risks if you skip acclimatization nights.",
        ],
        paragraphsHi: [
          "पहली बार हाई-ऑल्टिट्यूड जा रहे हैं तो शिमला–नारकंडा–सांगला/कल्पा–नाको–ताबो रूट चुनें। इसमें ऊंचाई धीरे-धीरे बढ़ती है जिससे शरीर को 3,800 से 4,500 मीटर के अनुकूल ढलने का समय मिलता है।",
          "मनाली से अटल टनल व कुंजुम दर्रा (4,551 मी) होकर प्रवेश करना छोटा और रोमांचक है, लेकिन एक ही दिन में ऊंचाई अचानक बढ़ जाती है जिससे सिरदर्द या AMS का खतरा रहता है।",
        ],
      },
      {
        heading: "2. Vehicle Clearance, Fuel & Water Crossing Rules",
        headingHi: "2. वाहन ग्राउंड क्लीयरेंस, फ्यूल और नाले पार करने के नियम",
        paragraphs: [
          "The Kaza–Batal–Gramphu stretch between June and September remains unpaved with rocky riverbed sections (especially Pagal Nala and Chota Dara). Always cross glacier melt streams early in the morning before 10:30 AM when water volume is lowest.",
        ],
        paragraphsHi: [
          "जून से सितंबर के बीच काज़ा–बाताल–ग्राम्फू मार्ग पथरीला रहता है और दोपहर में बर्फ पिघलने से पानी के नाले तेज हो जाते हैं। इसलिए छोटे दरा व पागल नाला सुबह 10:30 बजे से पहले पार करें।",
        ],
        bullets: [
          "Top up tank at Tapri / Powari / Reckong Peo before entering upper Spiti, and refill at Kaza.",
          "Carry extra engine coolant, tow rope, portable tyre inflator, and puncture repair kit.",
          "BSNL/Jio postpaid SIMs work best around Kaza; keep downloaded Google Maps offline.",
        ],
        bulletsHi: [
          "ऊपरी स्पीति में प्रवेश से पहले टापरी / रिकांग पियो में टैंक फुल कराएं और फिर काज़ा में रिफिल करें।",
          "कार में पोर्टेबल टायर इन्फ्लेटर, टो रोप, कूलेंट और पंचर किट अवश्य रखें।",
          "काज़ा क्षेत्र में BSNL व Jio के पोस्टपेड सिम सबसे अच्छा काम करते हैं; ऑफलाइन मैप डाउनलोड रखें।",
        ],
      },
      {
        heading: "3. Respectful Village Stays & Zero-Waste Ethics",
        headingHi: "3. गांवों के होमस्टे और पर्यावरण संरक्षण",
        paragraphs: [
          "Spiti villages operate on fragile glacial water supplies and solar heating. Carry a reusable insulated flask and refill boiled/filtered water at homestays instead of discarding dozens of plastic bottles across Komik, Dhankar, and Pin Valley.",
        ],
        paragraphsHi: [
          "स्पीति के गांव सीमित ग्लेशियर पानी व सोलर ऊर्जा पर निर्भर हैं। प्लास्टिक की बोतलें फैलाने के बजाय होमस्टे से उबला या फ़िल्टर पानी थर्मल फ्लास्क में भरवाएं।",
        ],
      },
    ],
    recommendedHref: "/trips",
    recommendedCta: "Browse Approved Spiti Circuits",
    recommendedCtaHi: "स्पीति सर्किट पैकेज देखें",
  },
  {
    slug: "meghalaya-living-root-bridges-shillong-cherrapunji",
    title: "Meghalaya Explorer: Shillong, Sohra (Cherrapunji), Nongriat & Dawki River",
    titleHi: "मेघालय यात्रा गाइड: शिलांग, चेरापूंजी, लिविंग रूट ब्रिज और दावकी नदी",
    category: "Northeast & Nature",
    categoryHi: "पूर्वोत्तर व प्रकृति",
    region: "Meghalaya (Khasi & Jaintia Hills)",
    regionHi: "मेघालय (खासी व जयंतिया हिल्स)",
    bestSeason: "Oct – April (Crystal Dawki), June – Sept (Waterfalls)",
    bestSeasonHi: "अक्टूबर – अप्रैल (साफ दावकी नदी), जून – सितंबर (झरने)",
    readTime: "6 min read",
    updatedAt: "December 2026",
    author: "Travago Editorial Desk • Northeast Circuit Notes",
    coverImage:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=80",
    summary:
      "How to time Dawki's glass-clear Umngot river, climb the 3,500 steps of Double-Decker Living Root Bridge without knee fatigue, and plan Guwahati airport transfers smoothly.",
    summaryHi:
      "दावकी की कांच जैसी साफ उमनगोट नदी देखने का सही महीना, डबल-डेकर लिविंग रूट ब्रिज की 3,500 सीढ़ियों का स्मार्ट प्लान और गुवाहाटी एयरपोर्ट से ट्रांसफर की पूरी जानकारी।",
    quickFacts: [
      { label: "Entry Gateway", labelHi: "प्रवेश शहर", value: "Guwahati (GAU) / Shillong Airport", valueHi: "गुवाहाटी (GAU) / शिलांग" },
      { label: "Highlight Trek", labelHi: "प्रमुख ट्रैक", value: "Nongriat Double-Decker (~3,500 steps)", valueHi: "नोंग्रिएट डबल-डेकर (~3,500 सीढ़ियां)" },
      { label: "Cleanest Village", labelHi: "सबसे स्वच्छ गांव", value: "Mawlynnong (East Khasi Hills)", valueHi: "मावलिननोंग (ईस्ट खासी हिल्स)" },
      { label: "Trip Length", labelHi: "अवधि", value: "4 to 6 Days", valueHi: "4 से 6 दिन" },
    ],
    sections: [
      {
        heading: "1. Two Completely Different Faces of Meghalaya",
        headingHi: "1. मौसम के अनुसार मेघालय के दो अलग रूप",
        paragraphs: [
          "During July–September monsoon, Nohkalikai, Seven Sisters, and Wei Sawdong waterfalls roar at peak power, shrouded in dramatic mist. However, Umngot River at Dawki turns muddy brown during heavy rains.",
          "If your dream photograph is floating boats seeming to hover over crystal-transparent green water in Dawki and Shnongpdeng, visit between late October and mid-March.",
        ],
        paragraphsHi: [
          "जुलाई से सितंबर के मानसून में नोहकलिकाई, सेवन सिस्टर्स और वेई सॉडॉन्ग झरने पूरे उफान पर होते हैं, लेकिन तेज बारिश में दावकी नदी का पानी मटमैला हो जाता है।",
          "अगर आप दावकी की क्रिस्टल-क्लियर हरी उमनगोट नदी में तैरती नावों का प्रसिद्ध दृश्य देखना चाहते हैं, तो अक्टूबर के अंत से मार्च के बीच जाएं।",
        ],
      },
      {
        heading: "2. Tackling Nongriat & Rainbow Falls Smartly",
        headingHi: "2. नोंग्रिएट और रेनबो फॉल्स ट्रैक की सही रणनीति",
        paragraphs: [
          "Start descending from Tyrna village by 7:00 AM with a light daypack and trekking pole. Reaching Nongriat takes roughly 90 minutes downhill; climbing back up the steep stone stairs takes 2–2.5 hours. Staying one night in a simple Nongriat guesthouse lets you hike peacefully onward to Rainbow Falls before day-trippers arrive.",
        ],
        paragraphsHi: [
          "तिर्ना गांव से सुबह 7:00 बजे हल्के बैग के साथ नीचे उतरना शुरू करें। नोंग्रिएट पहुंचने में लगभग 90 मिनट लगते हैं, जबकि वापस ऊपर चढ़ने में 2–2.5 घंटे लगते हैं। एक रात नोंग्रिएट में रुकने से आप बिना भीड़ के रेनबो फॉल्स तक आसानी से जा सकते हैं।",
        ],
      },
    ],
    recommendedHref: "/trips",
    recommendedCta: "Explore Meghalaya Tours",
    recommendedCtaHi: "मेघालय टूर पैकेज देखें",
  },
  {
    slug: "how-to-hire-travel-photographer-drone-creator-india",
    title: "How to Hire a Verified Travel Photographer or Drone Creator in India Safely",
    titleHi: "भारत में सत्यापित ट्रैवल फोटोग्राफर या ड्रोन क्रिएटर सुरक्षित तरीके से कैसे बुक करें",
    category: "Creator Playbook",
    categoryHi: "क्रिएटर व बुकिंग गाइड",
    region: "Pan-India (36 States & UTs)",
    regionHi: "संपूर्ण भारत (36 राज्य व UT)",
    bestSeason: "Year-Round",
    bestSeasonHi: "पूरे वर्ष उपलब्ध",
    readTime: "5 min read",
    updatedAt: "December 2026",
    author: "Travago Marketplace & Escrow Team",
    coverImage:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80",
    summary:
      "A practical checklist for couples, solo travellers, and boutique resorts hiring photographers or DGCA-compliant drone creators: defining deliverables, checking drone no-fly zones, and protecting payments with escrow.",
    summaryHi:
      "कपल्स, सोलो ट्रैवलर्स और होटल ब्रांड्स के लिए फोटोग्राफर या ड्रोन क्रिएटर बुक करने से पहले डिलिवरेबल्स, ड्रोन नियम (DGCA) और एस्क्रो पेमेंट सुरक्षा की पूरी चेकलिस्ट।",
    quickFacts: [
      { label: "Booking Model", labelHi: "बुकिंग प्रणाली", value: "Milestone & Escrow Protected", valueHi: "एस्क्रो सुरक्षित भुगतान" },
      { label: "Deliverable Clarity", labelHi: "डिलिवरेबल स्पष्टता", value: "RAW vs Edited Photos, Reels & Aspect Ratio", valueHi: "एडिटेड फोटो, रील्स और फॉर्मेट" },
      { label: "Drone Compliance", labelHi: "ड्रोन नियम", value: "DGCA DigitalSky Green Zone Check", valueHi: "DGCA ग्रीन ज़ोन जांच" },
      { label: "Local Advantage", labelHi: "लोकल लाभ", value: "Zero flight/hotel markup with local pros", valueHi: "लोकल क्रिएटर से कम खर्च" },
    ],
    sections: [
      {
        heading: "1. Lock Deliverables Before Shoot Day",
        headingHi: "1. शूट से पहले डिलिवरेबल्स लिखित रूप में तय करें",
        paragraphs: [
          "Most creative misunderstandings happen when photo counts, vertical reel edits (9:16 vs 16:9), turnaround days, and raw file rights aren't agreed upfront. Before paying a booking milestone, confirm exact shoot hours, number of edited stills, number of Instagram/YouTube cuts, and whether location entry tickets are covered by the client.",
        ],
        paragraphsHi: [
          "ज्यादातर मतभेद फोटो की संख्या, 9:16 रील्स बनाम लैंडस्केप वीडियो और डिलीवरी टाइमलाइन पहले से तय न होने के कारण होते हैं। बुकिंग से पहले शूट के घंटे, एडिटेड तस्वीरों की गिनती और टिकट खर्च पहले से तय कर लें।",
        ],
        bullets: [
          "Verify portfolio consistency: check full location series, not just 2 viral frames.",
          "Hire local city creators (Jaipur, Leh, Udaipur, Kochi, Goa) to avoid cross-city travel fees.",
          "Check DGCA DigitalSky zones before requesting drone footage near forts, borders, or temples.",
        ],
        bulletsHi: [
          "सिर्फ 1–2 वायरल क्लिप के बजाय क्रिएटर का पूरा लोकेशन पोर्टफोलियो देखें।",
          "जयपुर, लेह, गोवा या कोच्चि जैसे शहरों में लोकल क्रिएटर बुक करने से फ्लाइट व होटल का खर्च बचता है।",
          "किले, मंदिर या बॉर्डर एरिया में ड्रोन शूट से पहले DGCA ग्रीन ज़ोन की अनुमति अवश्य जांचें।",
        ],
      },
      {
        heading: "2. Why Escrow Beats Informal Cash Advances",
        headingHi: "2. अनौपचारिक एडवांस के बजाय एस्क्रो सुरक्षा क्यों बेहतर है",
        paragraphs: [
          "Direct cash or informal bank transfers leave both travellers and creators exposed to no-shows or delayed edits. Travago Pay / Razorpay checkout records every booking deliverable, holds funds safely during the shoot window, and protects both parties with transparent commission and receipt records.",
        ],
        paragraphsHi: [
          "सीधे कैश या अनौपचारिक ट्रांसफर में न तो डिलीवरी की गारंटी होती है और न ही रिफंड सुरक्षा। एस्क्रो-आधारित बुकिंग में पेमेंट रिकॉर्ड, डिलिवरेबल्स और इनवॉइस दोनों पक्षों को सुरक्षित रखते हैं।",
        ],
      },
    ],
    recommendedHref: "/creators",
    recommendedCta: "Discover Verified Indian Creators",
    recommendedCtaHi: "सत्यापित भारतीय क्रिएटर्स खोजें",
  },
  {
    slug: "essential-indian-travel-gear-packing-checklist",
    title: "Smart Travel Gear Checklist for Indian Trains, Flights & Mountain Treks",
    titleHi: "भारतीय ट्रेन, फ्लाइट और पहाड़ी ट्रैक के लिए स्मार्ट ट्रैवल गियर चेकलिस्ट",
    category: "Packing & Safety",
    categoryHi: "पैकिंग व सुरक्षा गाइड",
    region: "Pan-India Travel",
    regionHi: "ऑल-इंडिया ट्रैवल",
    bestSeason: "All Seasons",
    bestSeasonHi: "सभी मौसम",
    readTime: "5 min read",
    updatedAt: "December 2026",
    author: "Travago Gear & Field Testing Desk",
    coverImage:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1400&q=80",
    summary:
      "Learn how to pack light under 7 kg domestic cabin limits while staying ready for overnight Indian Railway journeys, sudden monsoon showers, and multi-day Himalayan hikes.",
    summaryHi:
      "घरेलू फ्लाइट के 7 किलो केबिन बैग नियम के अंदर रहते हुए भारतीय ट्रेन सफर, अचानक बारिश और पहाड़ी ट्रैक के लिए सही बैकपैक, जूते और इलेक्ट्रॉनिक्स चुनने का तरीका।",
    quickFacts: [
      { label: "Cabin Sweet Spot", labelHi: "आदर्श केबिन बैग", value: "35L – 45L soft backpack", valueHi: "35L – 45L सॉफ्ट बैकपैक" },
      { label: "Power Bank Rule", labelHi: "पावर बैंक नियम", value: "Always in Cabin bag (never check-in)", valueHi: "हमेशा केबिन बैग में रखें" },
      { label: "Train Security", labelHi: "ट्रेन सुरक्षा", value: "Cable lock + padded laptop sleeve", valueHi: "केबल लॉक व पैडेड लैपटॉप स्लीव" },
      { label: "Monsoon Shield", labelHi: "बारिश से बचाव", value: "Rain cover + ziplock pouches", valueHi: "रेन कवर और वाटरप्रूफ पाउच" },
    ],
    sections: [
      {
        heading: "1. Backpack Sizing & Compression Discipline",
        headingHi: "1. सही बैकपैक साइज और कम्प्रेशन पैकिंग",
        paragraphs: [
          "Hard-shell suitcases work well for airport-to-hotel cabs, but struggle on steep Shimla stairs, sleeper train berths, and narrow houseboat ramps. A 40L–45L cabin-compliant rucksack with compression cubes keeps weight tight against your shoulders and fits easily into overhead domestic aircraft bins.",
        ],
        paragraphsHi: [
          "हार्ड-शेल ट्रॉली केवल एयरपोर्ट से होटल तक ठीक रहती है, लेकिन पहाड़ी सीढ़ियों, स्लीपर ट्रेन बर्थ और नावों पर 40L–45L का बैकपैक व पैकिंग क्यूब्स कहीं अधिक सुविधाजनक और हल्के रहते हैं।",
        ],
        bullets: [
          "Keep all lithium power banks (10,000–20,000mAh) inside cabin carry-on as per DGCA aviation safety rules.",
          "Test trekking boots on 2–3 neighborhood walks before departure to prevent painful heel blisters.",
          "Use an insulated stainless steel flask instead of buying single-use plastic water bottles at stations.",
        ],
        bulletsHi: [
          "DGCA नियमों के अनुसार पावर बैंक हमेशा केबिन बैग में रखें, चेक-इन लगेज में नहीं।",
          "ट्रिप से पहले नए ट्रैकिंग शूज 2–3 बार पहनकर टहलें ताकि पहाड़ पर छाले न पड़ें।",
          "इंसुलेटेड स्टील फ्लास्क साथ रखें — यह पर्यावरण और बजट दोनों बचाता है।",
        ],
      },
    ],
    recommendedHref: "/shop",
    recommendedCta: "View Curated Travel Gear",
    recommendedCtaHi: "चुनिंदा ट्रैवल गियर देखें",
  },
  {
    slug: "ladakh-leh-inner-line-permit-safety-guide",
    title: "Ladakh & Pangong Tso Field Guide: Acclimatization, Permits & High Passes",
    titleHi: "लद्दाख और पैंगोंग त्सो गाइड: एक्लिमेटाइजेशन, परमिट और ऊंचे दर्रों की तैयारी",
    category: "Road Trips",
    categoryHi: "रोड ट्रिप व एडवेंचर",
    region: "Ladakh (UT)",
    regionHi: "लद्दाख (केंद्रशासित प्रदेश)",
    bestSeason: "Mid-May – September",
    bestSeasonHi: "मध्य मई – सितंबर",
    readTime: "6 min read",
    updatedAt: "December 2026",
    author: "Travago Editorial Desk • High-Altitude Notes",
    coverImage:
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1400&q=80",
    summary:
      "Flying into Leh (3,500 m) requires 48 hours of strict rest before crossing Khardung La or Chang La. Understand Environment Fee receipts, Protected Area Permits, hydration, and cold-weather camera care.",
    summaryHi:
      "लेह एयरपोर्ट (3,500 मी) पर उतरने के बाद खारदुंग ला या चांग ला जाने से पहले 48 घंटे आराम क्यों जरूरी है? परमिट, पर्यावरण शुल्क, हाइड्रेशन और कैमरा बैटरी टिप्स जानें।",
    quickFacts: [
      { label: "Leh Altitude", labelHi: "लेह की ऊंचाई", value: "3,500 m (11,483 ft)", valueHi: "3,500 मीटर (11,483 फीट)" },
      { label: "Rest Rule", labelHi: "अनिवार्य आराम", value: "Minimum 36–48 hrs in Leh on arrival", valueHi: "पहुंचने पर 36–48 घंटे आराम" },
      { label: "Network Note", labelHi: "नेटवर्क नियम", value: "Postpaid SIMs only (Prepaid won't latch)", valueHi: "केवल पोस्टपेड सिम काम करते हैं" },
      { label: "Key Circuit", labelHi: "मुख्य सर्किट", value: "Leh → Nubra → Pangong → Hanle", valueHi: "लेह → नुब्रा → पैंगोंग → हानले" },
    ],
    sections: [
      {
        heading: "1. Never Skip the 48-Hour Leh Rest Window",
        headingHi: "1. लेह में पहले 48 घंटे आराम करना क्यों बेहद जरूरी है",
        paragraphs: [
          "Visitors flying straight from Delhi or Mumbai jump from sea level to 3,500 meters in 80 minutes. Keep Day 1 strictly calm—sip warm water, eat light carbohydrates, avoid alcohol, and skip strenuous stairs until your resting oxygen saturation stabilizes. Only on Day 3 should you cross Khardung La toward Nubra Valley or Chang La toward Pangong Lake.",
        ],
        paragraphsHi: [
          "दिल्ली या मुंबई से फ्लाइट द्वारा 80 मिनट में आप 3,500 मीटर की ऊंचाई पर पहुंचते हैं। पहले दिन केवल हल्का भोजन, गर्म पानी और पूर्ण विश्राम करें। कम से कम 36–48 घंटे बाद ही नुब्रा या पैंगोंग की ओर बढ़ें।",
        ],
        bullets: [
          "Prepaid SIM cards purchased outside Ladakh/J&K do not receive network in Leh — carry a postpaid connection.",
          "Domestic tourists must carry Environment Fee / Green Tax receipts and valid photo ID for Nubra, Pangong, and Tso Moriri.",
          "Keep spare camera/drone batteries inside warm inner jacket pockets overnight near Pangong Tso.",
        ],
        bulletsHi: [
          "बाहर के राज्यों का प्रीपेड सिम लद्दाख में काम नहीं करता — पोस्टपेड सिम या लोकल सिम रखें।",
          "नुब्रा, पैंगोंग और त्सो मोरीरी के लिए पर्यावरण शुल्क रसीद और मूल पहचान पत्र साथ रखें।",
          "पैंगोंग झील की कड़ाके की ठंड में कैमरा व ड्रोन बैटरी को गर्म जैकेट की अंदरूनी जेब में रखें।",
        ],
      },
    ],
    recommendedHref: "/creators?state=Ladakh%20(UT)",
    recommendedCta: "Find Ladakh Creators & Expeditions",
    recommendedCtaHi: "लद्दाख क्रिएटर्स व एक्सपेडिशन देखें",
  },
];

export function getTravelGuideBySlug(slug: string): TravelGuideArticle | undefined {
  return ORIGINAL_TRAVEL_GUIDES.find((g) => g.slug === slug);
}
