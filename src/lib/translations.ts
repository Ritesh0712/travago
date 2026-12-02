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
  "nav.shop": { en: "Shop Gear", hi: "शॉप गियर" },
  "nav.bookings": { en: "Bookings", hi: "मेरी बुकिंग" },
  "nav.admin": { en: "Admin", hi: "एडमिन" },
  "nav.login": { en: "Login / Signup", hi: "लॉगिन / साइन अप" },
  "nav.logout": { en: "Logout", hi: "लॉगआउट" },
  "nav.creatorStudio": { en: "Creator Studio", hi: "क्रिएटर स्टूडियो" },
  "nav.brandDashboard": { en: "Brand Dashboard", hi: "ब्रांड डैशबोर्ड" },
  "nav.messages": { en: "Messages & Inquiries", hi: "संदेश व पूछताछ" },
  "nav.adminConsole": { en: "Admin Console", hi: "एडमिन कंसोल" },
  "nav.searchPlaceholder": { en: "Search destinations, creators, trips...", hi: "स्थान, क्रिएटर्स, यात्राएं खोजें..." },

  // Hero & Homepage
  "hero.badge": { en: "Travel Creator Marketplace • 36 Indian States & UTs", hi: "ट्रैवल क्रिएटर मार्केटप्लेस • सभी 36 राज्य और केंद्रशासित प्रदेश" },
  "hero.headingPrefix": { en: "Where to next in", hi: "भारत में अगली यात्रा कहां" },
  "hero.headingHighlight": { en: "India?", hi: "करना चाहेंगे?" },
  "hero.headingSub": { en: "Hire elite travel photographers, videographers & reel creators, book multi-day yatra circuits, and explore brand campaigns.", hi: "शीर्ष ट्रैवल फोटोग्राफर्स, ड्रोन वीडियोग्राफर्स और रील क्रिएटर्स को हायर करें, बहु-दिवसीय यात्रा पैकेज बुक करें और ब्रांड अभियानों से जुड़ें।" },
  "hero.title": { en: "Discover India Through Verified Travel Creators", hi: "सत्यापित ट्रैवल क्रिएटर्स के संग भारत को जानें" },
  "hero.subtitle": { en: "Book certified travel photographers, drone videographers & curated multi-day circuit yatras across all 36 Indian states.", hi: "सभी 36 राज्यों में प्रमाणित फोटोग्राफर, ड्रोन वीडियोग्राफर और बहु-दिवसीय यात्रा सर्किट बुक करें।" },
  "hero.searchButton": { en: "Explore India", hi: "भारत घूमें" },
  "hero.exploreNow": { en: "Explore Now", hi: "अभी देखें" },
  "hero.trending": { en: "Trending Destinations", hi: "लोकप्रिय गंतव्य" },

  // Hero Omni Search
  "search.tabAll": { en: "Search All", hi: "सभी खोजें" },
  "search.tabTrips": { en: "Trip Packages", hi: "ट्रिप पैकेज" },
  "search.tabCreators": { en: "Travel Creators", hi: "ट्रैवल क्रिएटर्स" },
  "search.tabStates": { en: "States & UTs", hi: "राज्य व UT" },
  "search.tabLanguages": { en: "By Language", hi: "भाषा अनुसार" },
  "search.tabShop": { en: "Travel Gear", hi: "ट्रैवल गियर" },
  "search.phAll": { en: "Places to go, creators, Kedarnath trips...", hi: "घूमने की जगह, क्रिएटर्स, केदारनाथ यात्रा खोजें..." },
  "search.phTrips": { en: "Search Rishikesh to Kedarnath, Spiti Valley, Meghalaya...", hi: "ऋषिकेश से केदारनाथ, स्पीति वैली, मेघालय खोजें..." },
  "search.phCreators": { en: "Search creator name, drone videographers, reel makers...", hi: "क्रिएटर का नाम, ड्रोन वीडियोग्राफर, रील मेकर खोजें..." },
  "search.phStates": { en: "Enter an Indian state (Rajasthan, Ladakh, Goa, Kerala...)", hi: "राज्य लिखें (राजस्थान, लद्दाख, गोवा, केरल...)" },
  "search.phLanguages": { en: "Find creators in Hindi, Tamil, Malayalam, Marathi...", hi: "हिन्दी, तमिल, मलयालम, मराठी में क्रिएटर्स खोजें..." },
  "search.phShop": { en: "Search backpacks, trekking shoes, power banks...", hi: "बैकपैक, ट्रैकिंग शूज, पॉवर बैंक खोजें..." },
  "search.anyLang": { en: "Any Language", hi: "कोई भी भाषा" },
  "search.btn": { en: "Search", hi: "खोजें" },
  "search.trendingLabel": { en: "Trending:", hi: "ट्रेंडिंग:" },
  "search.matching": { en: "Matching Destinations & Circuits", hi: "मिलते-जुलते गंतव्य और सर्किट" },

  // Homepage Quick Cards & Stats
  "home.cardTrips": { en: "Trips & Yatras", hi: "यात्राएं व टूर" },
  "home.cardTripsSub": { en: "Kedarnath, Spiti, Kerala circuits", hi: "केदारनाथ, स्पीति, केरल, राजस्थान सर्किट" },
  "home.toursBadge": { en: "Tours", hi: "यात्राएं" },
  "home.cardCreators": { en: "Travel Creators", hi: "ट्रैवल क्रिएटर्स" },
  "home.cardCreatorsSub": { en: "Photographers, reels & drone videographers", hi: "फोटोग्राफर, रील्स और ड्रोन वीडियोग्राफर" },
  "home.verifiedBadge": { en: "Verified", hi: "सत्यापित" },
  "home.cardShop": { en: "Travel Shop", hi: "ट्रैवल शॉप" },
  "home.cardShopSub": { en: "Field-tested trekking essentials", hi: "यात्रा व ट्रैकिंग के जरूरी सामान" },
  "home.gearBadge": { en: "Gear", hi: "गियर" },
  "home.statStates": { en: "States & UTs Covered", hi: "राज्य व केंद्रशासित प्रदेश" },
  "home.statPortfolios": { en: "Verified Portfolios", hi: "सत्यापित पोर्टफोलियो" },
  "home.statEscrow": { en: "Travago Pay Protection", hi: "Travago Pay एस्क्रो सुरक्षा" },
  "home.statFee": { en: "Fair Platform Fee", hi: "पारदर्शी प्लेटफॉर्म शुल्क" },

  // Homepage Sections
  "home.tripsEyebrow": { en: "Admin Verified Multi-Day Itineraries", hi: "एडमिन द्वारा सत्यापित बहु-दिवसीय यात्राएं" },
  "home.tripsHeading": { en: "Curated Multi-Day Trips & Yatras", hi: "विशेष बहु-दिवसीय यात्राएं व टूर पैकेज" },
  "home.tripsDesc": { en: "Complete routes with daily photos, stays, meals, and transport inspected by our moderation team.", hi: "रोज़ की फोटो, ठहरने, भोजन और परिवहन के साथ संपूर्ण और जांचा-परखा यात्रा कार्यक्रम।" },
  "home.exploreAllTrips": { en: "Explore all trips", hi: "सभी यात्राएं देखें" },
  "home.viewPlan": { en: "View Plan", hi: "प्लान देखें" },

  "home.creatorsEyebrow": { en: "Verified Portfolio Specialists", hi: "सत्यापित पोर्टफोलियो विशेषज्ञ" },
  "home.creatorsHeading": { en: "Featured Travel Creators & Photographers", hi: "प्रमुख ट्रैवल क्रिएटर्स और फोटोग्राफर्स" },
  "home.creatorsDesc": { en: "Hire vetted photographers, 4K drone videographers, and Instagram reel creators for personal trips and brand shoots.", hi: "निजी यात्राओं और ब्रांड शूट के लिए जांचे-परखे फोटोग्राफर्स, 4K ड्रोन वीडियोग्राफर्स और रील क्रिएटर्स बुक करें।" },
  "home.exploreAllCreatorsPrefix": { en: "Explore all", hi: "सभी देखें:" },
  "home.creatorsWord": { en: "creators", hi: "क्रिएटर्स" },

  "home.campEyebrow": { en: "Brand Collaborations & Stays", hi: "ब्रांड कोलैबोरेशन और स्टे" },
  "home.campHeading": { en: "Active Brand Campaigns & Sponsored Trips", hi: "सक्रिय ब्रांड अभियान और स्पॉन्सर्ड ट्रिप्स" },
  "home.campDesc": { en: "Hotels, resorts, and tourism boards hiring creators with paid compensation and complimentary stays.", hi: "होटल, रिसॉर्ट और टूरिज्म बोर्ड द्वारा पेड प्रोजेक्ट्स और मुफ्त स्टे के अवसर।" },
  "home.sponsoredTrips": { en: "Sponsored Trips", hi: "स्पॉन्सर्ड ट्रिप्स" },
  "home.browseCampaigns": { en: "Browse All Campaigns", hi: "सभी अभियान देखें" },
  "home.pitchProposal": { en: "Pitch Proposal", hi: "प्रस्ताव भेजें" },
  "home.budgetFee": { en: "Budget / Fee", hi: "बजट / शुल्क" },
  "home.sponsoredStay": { en: "Sponsored Stay", hi: "स्पॉन्सर्ड स्टे" },

  "home.statesEyebrow": { en: "Discover India", hi: "भारत की खोज करें" },
  "home.statesHeading": { en: "Explore Indian States & Circuits", hi: "भारत के प्रमुख राज्य और यात्रा सर्किट" },
  "home.statesDesc": { en: "Select a state to find verified creators, seasonal weather, and top circuits.", hi: "सत्यापित क्रिएटर्स, उपयुक्त मौसम और मुख्य सर्किट जानने के लिए राज्य चुनें।" },
  "home.allDestinations": { en: "All Destinations", hi: "सभी गंतव्य" },
  "home.bestSeason": { en: "Best:", hi: "सर्वोत्तम समय:" },
  "home.viewArrow": { en: "View", hi: "देखें" },

  "home.langEyebrow": { en: "Multilingual Marketplace", hi: "बहुभाषी मार्केटप्लेस" },
  "home.langHeading": { en: "Collaborate in your preferred Indian language", hi: "अपनी पसंदीदा भारतीय भाषा में क्रिएटर्स से जुड़ें" },
  "home.langDesc": { en: "Connect with creators fluent in Hindi, English, Marathi, Tamil, Bengali, Malayalam, and regional dialects.", hi: "हिन्दी, अंग्रेज़ी, मराठी, तमिल, बंगाली, मलयालम और क्षेत्रीय भाषाएं बोलने वाले क्रिएटर्स से सीधे जुड़ें।" },
  "home.viewAllLangs": { en: "+ View all languages", hi: "+ सभी भाषाएं देखें" },

  "home.revEyebrow": { en: "Verified Deliverables", hi: "सत्यापित कार्य समीक्षा" },
  "home.revHeading": { en: "Client Testimonials & Reviews", hi: "ग्राहकों के अनुभव व समीक्षाएं" },
  "home.hireVerifiedCreator": { en: "Hire a verified creator", hi: "सत्यापित क्रिएटर हायर करें" },
  "home.verifiedAssignment": { en: "Verified Assignment", hi: "सत्यापित प्रोजेक्ट" },

  "home.gearEyebrow": { en: "India Travel Gear", hi: "भारत ट्रैवल गियर" },
  "home.gearHeading": { en: "Top Essentials for Your Journey", hi: "आपकी यात्रा के लिए जरूरी सामान" },
  "home.gearDesc": { en: "Field-tested gear curated for mountain treks, rail journeys, and domestic travel.", hi: "पहाड़ी ट्रेक, रेल सफर और घरेलू यात्राओं के लिए परखे हुए बेहतरीन गियर।" },
  "home.visitShop": { en: "Visit Travel Shop", hi: "ट्रैवल शॉप पर जाएं" },
  "home.viewGear": { en: "View Gear", hi: "गियर देखें" },

  "home.partnerEyebrow": { en: "Government & Portfolio Verified Network", hi: "सत्यापित एवं भरोसेमंद पार्टनर नेटवर्क" },
  "home.partnerHeading": { en: "Partner with Travago India", hi: "Travago India के साथ पार्टनर बनें" },
  "home.partnerDesc": { en: "All regular signups register as Travellers. To monetize your travel media, hire vetted creators, or publish packaged tours, join our verified partner ecosystem.", hi: "सामान्य साइनअप यात्री के रूप में होता है। यात्रा मीडिया से कमाई करने, क्रिएटर्स हायर करने या टूर पैकेज लिस्ट करने के लिए हमारे पार्टनर नेटवर्क से जुड़ें।" },
  "home.joinCreatorTitle": { en: "Join as Travel Creator", hi: "ट्रैवल क्रिएटर के रूप में जुड़ें" },
  "home.joinCreatorDesc": { en: "For photographers, drone pilots, and Reel makers. Showcase packages, get booked by travellers, and apply for paid resort campaigns.", hi: "फोटोग्राफर्स, ड्रोन पायलट्स और रील मेकर्स के लिए। पैकेज दिखाएं, बुकिंग पाएं और पेड ब्रांड अभियानों के लिए आवेदन करें।" },
  "home.joinCreatorCta": { en: "Join as Creator", hi: "क्रिएटर बनें" },
  "home.joinBrandTitle": { en: "Partner as Brand / Hotel", hi: "ब्रांड / होटल पार्टनर बनें" },
  "home.joinBrandDesc": { en: "For luxury resorts, boutique homestays, tourism boards, and agencies. Hire top travel creators and publish sponsored marketing trips.", hi: "लग्ज़री रिसॉर्ट्स, होमस्टे, टूरिज्म बोर्ड और एजेंसियों के लिए। टॉप क्रिएटर्स हायर करें और स्पॉन्सर्ड ट्रिप्स चलाएं।" },
  "home.joinBrandCta": { en: "Register Brand", hi: "ब्रांड रजिस्टर करें" },
  "home.joinPlannerTitle": { en: "Trip Planner & Tour Captain", hi: "ट्रिप प्लानर और टूर कैप्टन" },
  "home.joinPlannerDesc": { en: "For licensed tour operators, mountain expedition leaders, and travel agencies. Craft multi-day packaged itineraries and host groups.", hi: "लाइसेंस प्राप्त टूर ऑपरेटर्स, एक्सपीडिशन लीडर्स और ट्रैवल एजेंसियों के लिए। बहु-दिवसीय यात्राएं लिस्ट करें।" },
  "home.joinPlannerCta": { en: "Apply as Planner", hi: "प्लानर बनें" },

  // Trips & Yatras Page
  "trips.eyebrow": { en: "Admin-Reviewed Multi-Day Indian Expeditions", hi: "एडमिन-सत्यापित बहु-दिवसीय भारतीय यात्राएं" },
  "trips.pageHeading": { en: "Curated Multi-Day Trip Packages", hi: "सत्यापित बहु-दिवसीय टूर एवं यात्रा पैकेज" },
  "trips.pageSub": { en: "Inspect full day-by-day plans, overnight stays, and real route photos for every day before you book securely in INR with Travago Pay.", hi: "Travago Pay से सुरक्षित बुकिंग से पहले हर दिन का पूरा प्लान, होटल स्टे और रूट की असली तस्वीरें देखें।" },
  "trips.searchPh": { en: "Search destination e.g. Kedarnath, Spiti, Leh, Manali...", hi: "गंतव्य खोजें जैसे केदारनाथ, स्पीति, लेह, मनाली..." },
  "trips.allStates": { en: "All 36 States & UTs", hi: "सभी 36 राज्य और केंद्रशासित प्रदेश" },
  "trips.anyDuration": { en: "Any Duration", hi: "कोई भी अवधि" },
  "trips.upTo3": { en: "Up to 3 Days", hi: "3 दिनों तक" },
  "trips.upTo5": { en: "Up to 5 Days", hi: "5 दिनों तक" },
  "trips.upTo7": { en: "Up to 7 Days", hi: "7 दिनों तक" },
  "trips.days": { en: "Days", hi: "दिन" },
  "trips.dayWord": { en: "Day", hi: "दिन" },
  "trips.nights": { en: "Nights", hi: "रातें" },
  "trips.bookNow": { en: "Book Yatra Now", hi: "अभी यात्रा बुक करें" },
  "trips.viewDetails": { en: "View Details & Itinerary", hi: "विवरण और कार्ययोजना देखें" },
  "trips.mapView": { en: "India Map", hi: "भारत मानचित्र" },
  "trips.gridView": { en: "Grid", hi: "ग्रिड दृश्य" },
  "trips.gstIncluded": { en: "All Taxes & GST Included", hi: "सभी कर और जीएसटी शामिल" },
  "trips.verifiedItinerary": { en: "Verified Itinerary & Stays", hi: "सत्यापित कार्यक्रम व स्टे" },
  "trips.viewPlan": { en: "View Plan", hi: "प्लान देखें" },
  "trips.sortRecommended": { en: "Recommended", hi: "अनुशंसित" },
  "trips.sortShortest": { en: "Shortest Duration", hi: "सबसे कम दिन" },
  "trips.sortLongest": { en: "Longest Duration", hi: "सबसे अधिक दिन" },
  "trips.sortAZ": { en: "Name A–Z", hi: "नाम A–Z" },
  "trips.noMatch": { en: "No approved trips match your filters", hi: "आपके फ़िल्टर से कोई यात्रा नहीं मिली" },
  "trips.clearTry": { en: "Try clearing filters or submit your own multi-day route in Trip Planner Studio.", hi: "फ़िल्टर साफ़ करें या ट्रिप प्लानर स्टूडियो में अपनी यात्रा जोड़ें।" },
  "trips.backToAll": { en: "Back to All Multi-Day Trips", hi: "सभी यात्राओं पर वापस जाएं" },
  "trips.adminVerifiedTrip": { en: "Admin Verified Trip", hi: "एडमिन सत्यापित यात्रा" },
  "trips.route": { en: "Route:", hi: "रूट:" },
  "trips.pickup": { en: "Pickup", hi: "पिकअप स्थान" },
  "trips.languages": { en: "Languages", hi: "भाषाएं" },
  "trips.tripPlanner": { en: "Trip Planner", hi: "ट्रिप प्लानर" },
  "trips.completeRoute": { en: "Complete Route Breakdown", hi: "संपूर्ण मार्ग विवरण" },
  "trips.dailyPhotos": { en: "Itinerary & Daily Photos", hi: "दिन-प्रतिदिन योजना व तस्वीरें" },
  "trips.includedPkg": { en: "Included in Package", hi: "पैकेज में शामिल" },
  "trips.notIncluded": { en: "Not Included", hi: "पैकेज में शामिल नहीं" },
  "trips.pkgPrice": { en: "Package Price", hi: "पैकेज मूल्य" },
  "trips.perTraveller": { en: "per traveller", hi: "प्रति यात्री" },
  "trips.depDate": { en: "Preferred Departure Date *", hi: "प्रस्थान की तिथि चुनें *" },
  "trips.guestsCount": { en: "Number of Travellers", hi: "यात्रियों की संख्या" },
  "trips.phoneLabel": { en: "WhatsApp / Contact Phone", hi: "मोबाइल / व्हाट्सएप नंबर" },
  "trips.notesLabel": { en: "Special Notes for Planner", hi: "प्लानर के लिए विशेष निर्देश" },
  "trips.reserveContinue": { en: "Reserve Seat & Continue to Pay", hi: "सीट बुक करें और भुगतान करें" },

  // India Map Explorer
  "map.heading": { en: "Interactive India Map Explorer", hi: "इंटरएक्टिव भारत यात्रा मानचित्र" },
  "map.subTrips": { en: "Click any pin on the map to discover verified circuit tours across India.", hi: "सत्यापित टूर सर्किट देखने के लिए मानचित्र पर किसी भी पिन पर क्लिक करें।" },
  "map.subCreators": { en: "Click any pin on the map to discover verified creators & drone pilots across India.", hi: "सत्यापित क्रिएटर्स व ड्रोन पायलट्स देखने के लिए मानचित्र पर किसी पिन पर क्लिक करें।" },
  "map.resetAll": { en: "Reset to All India", hi: "पूरा भारत दिखाएं" },
  "map.topSpots": { en: "Top Attractions & Photo Spots", hi: "प्रमुख आकर्षण और फोटो स्पॉट्स" },
  "map.circuits": { en: "Circuits", hi: "सर्किट" },
  "map.multiDayTours": { en: "Multi-Day Tours", hi: "बहु-दिवसीय टूर" },
  "map.pros": { en: "Pros", hi: "क्रिएटर्स" },
  "map.photoDrone": { en: "Photographers & Drone", hi: "फोटोग्राफर व ड्रोन" },
  "map.explore": { en: "Explore", hi: "देखें:" },

  // Creators Marketplace
  "creators.eyebrow": { en: "Verified Travel Creator Marketplace • India", hi: "सत्यापित ट्रैवल क्रिएटर मार्केटप्लेस • भारत" },
  "creators.pageHeading": { en: "Hire Top Travel Photographers & Creators", hi: "शीर्ष ट्रैवल फोटोग्राफर्स और क्रिएटर्स हायर करें" },
  "creators.pageSub": { en: "Book vetted travel photographers, 4K FPV drone videographers, and viral Reels creators for luxury resorts, expedition campaigns, and private holidays.", hi: "लग्ज़री रिसॉर्ट्स, अभियान शूट और पारिवारिक छुट्टियों के लिए सत्यापित फोटोग्राफर, 4K ड्रोन पायलट और रील क्रिएटर्स बुक करें।" },
  "creators.searchPh": { en: "Search creator name, city, drone, lifestyle...", hi: "क्रिएटर का नाम, शहर, ड्रोन या कौशल खोजें..." },
  "creators.anyBudget": { en: "Any Starting Budget", hi: "कोई भी बजट" },
  "creators.under10k": { en: "Under ₹10,000", hi: "₹10,000 से कम" },
  "creators.under15k": { en: "Under ₹15,000", hi: "₹15,000 से कम" },
  "creators.under25k": { en: "Under ₹25,000", hi: "₹25,000 से कम" },
  "creators.hire": { en: "Hire Creator", hi: "क्रिएटर को हायर करें" },
  "creators.hireView": { en: "Hire / View", hi: "देखें / हायर करें" },
  "creators.chat": { en: "Chat", hi: "चैट करें" },
  "creators.startingFrom": { en: "Starting from", hi: "शुरुआती शुल्क" },
  "creators.startingPkg": { en: "Starting Package", hi: "शुरुआती पैकेज" },
  "creators.watchReels": { en: "Watch Reels", hi: "रील्स देखें" },
  "creators.reelBtn": { en: "Reel", hi: "रील" },
  "creators.verified": { en: "Verified", hi: "सत्यापित" },
  "creators.about": { en: "About the Creator", hi: "क्रिएटर के बारे में" },
  "creators.skillsEquip": { en: "Skills & Equipment", hi: "कौशल व उपकरण" },
  "creators.visualPortfolio": { en: "Visual Portfolio", hi: "विजुअल पोर्टफोलियो" },
  "creators.reviews": { en: "Verified Client Reviews", hi: "सत्यापित ग्राहक समीक्षाएं" },
  "creators.services": { en: "Service Packages", hi: "सर्विस पैकेज" },
  "creators.bookPackage": { en: "Book Package", hi: "पैकेज बुक करें" },
  "creators.available": { en: "available", hi: "उपलब्ध" },
  "creators.daysDelivery": { en: "Days Delivery", hi: "दिन में डिलीवरी" },
  "creators.sortTopRated": { en: "Top Rated ★", hi: "शीर्ष रेटिंग ★" },
  "creators.sortFollowers": { en: "Most Followers", hi: "सर्वाधिक फॉलोअर्स" },
  "creators.sortPriceLow": { en: "Price: Low to High", hi: "कीमत: कम से अधिक" },

  // Campaigns & Sponsored Trips
  "camp.eyebrow": { en: "Brand Campaigns & Paid Opportunities • India", hi: "ब्रांड अभियान और पेड अवसर • भारत" },
  "camp.pageHeading": { en: "Commercial Travel Campaigns", hi: "कमर्शियल ट्रैवल ब्रांड अभियान" },
  "camp.pageSub": { en: "Explore open campaigns published by luxury heritage hotels, tourism boards, and adventure operators. Submit your creative pitch and secure paid assignments.", hi: "हेरिटेज होटलों, टूरिज्म बोर्ड और एडवेंचर ब्रांड्स के पेड अभियानों के लिए अपना प्रपोजल भेजें।" },
  "camp.sponsoredEyebrow": { en: "Sponsored Travel • Luxury Stays • Barter Collabs", hi: "स्पॉन्सर्ड यात्राएं • लग्ज़री स्टे • बार्टर कोलैब" },
  "camp.sponsoredHeading": { en: "Sponsored Trips & Resort Collaborations", hi: "स्पॉन्सर्ड ट्रिप्स और रिसॉर्ट कोलैबोरेशन" },
  "camp.sponsoredSub": { en: "Travel across India on all-inclusive creator sponsorships. Luxury heritage villas, trans-Himalayan expeditions, and boutique wellness stays looking for content partners.", hi: "ऑल-इंक्लूसिव स्पॉन्सरशिप के साथ भारत घूमें और लक्ज़री रिसॉर्ट्स के लिए कंटेंट बनाएं।" },
  "camp.back": { en: "Back to Campaigns", hi: "सभी अभियानों पर जाएं" },
  "camp.brief": { en: "Campaign Brief", hi: "अभियान विवरण" },
  "camp.deliverables": { en: "Required Deliverables", hi: "आवश्यक डिलिवरेबल्स" },
  "camp.schedule": { en: "Campaign Schedule", hi: "अभियान समय-सारिणी" },
  "camp.submitPitch": { en: "Submit Proposal Pitch", hi: "अपना प्रस्ताव सबमिट करें" },
  "camp.viewApply": { en: "View & Apply", hi: "देखें व आवेदन करें" },

  // Shop Gear
  "shop.eyebrow": { en: "Travago India Curated Store • Field-Tested Travel Gear", hi: "Travago India स्टोर • परीक्षित ट्रैवल गियर" },
  "shop.pageHeading": { en: "Top Travel Essentials for Your Next Journey", hi: "आपकी अगली यात्रा के लिए बेहतरीन ट्रैवल गियर" },
  "shop.pageSub": { en: "Tested cabin backpacks, Himalayan trekking footwear, and high-capacity power banks trusted across Indian railways, flights, and mountain passes.", hi: "रेलवे, फ्लाइट और पहाड़ी ट्रेकिंग के लिए भरोसेमंद बैकपैक्स, जूते, पॉवर बैंक और कैमरा गियर।" },
  "shop.categoryLabel": { en: "Category:", hi: "श्रेणी:" },
  "shop.searchPh": { en: "Search travel gear...", hi: "ट्रैवल गियर खोजें..." },
  "shop.approxPrice": { en: "Approx. Price", hi: "अनुमानित कीमत" },
  "shop.noProducts": { en: "No products found in this category.", hi: "इस श्रेणी में कोई उत्पाद नहीं मिला।" },
  "shop.viewAllEss": { en: "View All Essentials", hi: "सभी गियर देखें" },

  // Bookings, Messages, Dashboard & Login
  "auth.signInTitle": { en: "Sign In to Travago India", hi: "Travago India में साइन इन करें" },
  "auth.signUpTitle": { en: "Create Your Travago Account", hi: "अपना Travago खाता बनाएं" },
  "auth.signInBtn": { en: "Sign In", hi: "साइन इन करें" },
  "auth.createAccBtn": { en: "Create Account", hi: "नया खाता बनाएं" },
  "auth.quickDemo": { en: "Quick Instant Demo Logins", hi: "त्वरित डेमो लॉगिन (1-क्लिक)" },

  "bookings.title": { en: "My Bookings & Orders", hi: "मेरी बुकिंग और ऑर्डर्स" },
  "bookings.sub": { en: "Manage your multi-day yatra tickets, creator hires, Travago Pay escrow releases, and GST invoices.", hi: "अपनी यात्रा बुकिंग, क्रिएटर हायर, एस्क्रो पेमेंट और जीएसटी टिकट यहां देखें।" },
  "bookings.back": { en: "Back to Bookings", hi: "मेरी बुकिंग पर वापस जाएं" },

  "messages.title": { en: "Messages & Inquiries", hi: "संदेश व पूछताछ इनबॉक्स" },
  "messages.sub": { en: "Direct real-time chat between Travellers, Verified Creators & Brands.", hi: "यात्रियों, सत्यापित क्रिएटर्स और ब्रांड्स के बीच सीधी बातचीत।" },

  // Checkout, Coupons & Invoices
  "checkout.couponCode": { en: "Have a Promo Code / Coupon?", hi: "क्या आपके पास प्रोमो कोड / कूपन है?" },
  "checkout.couponPh": { en: "Enter coupon e.g. TRAVAGO10", hi: "कूपन डालें जैसे TRAVAGO10" },
  "checkout.apply": { en: "Apply", hi: "लागू करें" },
  "checkout.remove": { en: "Remove", hi: "हटाएं" },
  "checkout.discount": { en: "Promo Discount", hi: "कूपन छूट" },
  "checkout.totalPayable": { en: "Total Payable Amount", hi: "कुल देय राशि" },
  "checkout.payNow": { en: "Pay with Razorpay", hi: "Razorpay द्वारा भुगतान करें" },
  "checkout.secureEscrow": { en: "100% Escrow Protected Booking", hi: "100% सुरक्षित एस्क्रो बुकिंग" },
  "checkout.completeTrip": { en: "Complete Trip Payment", hi: "यात्रा भुगतान पूरा करें" },
  "checkout.completeHire": { en: "Complete Creator Hire Payment", hi: "क्रिएटर भुगतान पूरा करें" },
  "invoice.downloadTicket": { en: "Download PDF Ticket & GST Invoice", hi: "पीडीएफ टिकट व जीएसटी चालान डाउनलोड करें" },
  "invoice.printTicket": { en: "Print / Save PDF Ticket", hi: "टिकट प्रिंट / PDF सेव करें" },
  "invoice.verifiedQR": { en: "Scan to Verify", hi: "सत्यापन हेतु स्कैन करें" },
  "invoice.confirmedPass": { en: "Confirmed Pass", hi: "कन्फर्म पास" },
  "invoice.tourPass": { en: "Multi-Day Tour Boarding Pass", hi: "बहु-दिवसीय यात्रा बोर्डिंग पास" },
  "invoice.creatorPass": { en: "Creator Escrow Booking Pass", hi: "क्रिएटर बुकिंग एस्क्रो पास" },
  "invoice.taxBreakdown": { en: "Tax Invoice & Payment Breakdown", hi: "जीएसटी टैक्स चालान एवं भुगतान विवरण" },

  // Footer
  "footer.follow": { en: "Follow Travago India", hi: "Travago India को फॉलो करें" },
  "footer.topDest": { en: "Top Destinations", hi: "प्रमुख गंतव्य" },
  "footer.marketplace": { en: "Marketplace", hi: "मार्केटप्लेस" },
  "footer.helplines": { en: "Safety & Official Helplines", hi: "सुरक्षा व आधिकारिक हेल्पलाइन" },
  "footer.ministry": { en: "Ministry of Tourism (Incredible India)", hi: "पर्यटन मंत्रालय (अतुल्य भारत)" },
  "footer.emergency": { en: "National Emergency (Police, Medical, Fire)", hi: "राष्ट्रीय आपातकालीन सेवा (पुलिस, मेडिकल, अग्निशमन)" },
  "footer.railways": { en: "Indian Railways (IRCTC / RailMadad)", hi: "भारतीय रेलवे (IRCTC / रेलमदद)" },
  "footer.currency": { en: "Currency:", hi: "मुद्रा:" },
  "footer.madeInIndia": { en: "100% Made in India", hi: "100% भारत में निर्मित" },

  // Common UI
  "common.save": { en: "Save Changes", hi: "परिवर्तन सहेजें" },
  "common.cancel": { en: "Cancel", hi: "रद्द करें" },
  "common.close": { en: "Close", hi: "बंद करें" },
  "common.loading": { en: "Loading...", hi: "लोड हो रहा है..." },
  "common.active": { en: "Active", hi: "सक्रिय" },
  "common.paused": { en: "Paused", hi: "रोका गया" },
  "common.language": { en: "Language", hi: "भाषा" },
  "common.reset": { en: "Reset", hi: "रीसेट करें" },
  "common.showing": { en: "Showing", hi: "दिखा रहे हैं" },
  "common.sort": { en: "Sort:", hi: "क्रमबद्ध:" },
  "common.all": { en: "All", hi: "सभी" },
  "common.verified": { en: "Verified", hi: "सत्यापित" },
};

const CATEGORY_HI_MAP: Record<string, string> = {
  All: "सभी",
  "Travel Photographer": "ट्रैवल फोटोग्राफर",
  "Drone Videographer": "ड्रोन वीडियोग्राफर",
  "Instagram Reel Creator": "इंस्टाग्राम रील क्रिएटर",
  "Travel Influencer": "ट्रैवल इन्फ्लुएंसर",
  "Travel Filmmaker": "ट्रैवल फिल्ममेकर",
  "UGC Creator": "यूजीसी क्रिएटर",
  "Food & Travel Creator": "फूड व ट्रैवल क्रिएटर",
  Bags: "बैग्स",
  Shoes: "जूते",
  Electronics: "इलेक्ट्रॉनिक्स",
  Accessories: "एक्सेसरीज़",
  Landscape: "लैंडस्केप",
  Reel: "रील",
};

const STATE_HI_MAP: Record<string, string> = {
  All: "सभी राज्य व UT",
  Rajasthan: "राजस्थान",
  Kerala: "केरल",
  Uttarakhand: "उत्तराखंड",
  "Himachal Pradesh": "हिमाचल प्रदेश",
  Ladakh: "लद्दाख",
  "Ladakh (UT)": "लद्दाख (UT)",
  Goa: "गोवा",
  Meghalaya: "मेघालय",
  Karnataka: "कर्नाटक",
  "Uttar Pradesh": "उत्तर प्रदेश",
  "Jammu and Kashmir": "जम्मू और कश्मीर",
  "Jammu & Kashmir (UT)": "जम्मू और कश्मीर (UT)",
  Maharashtra: "महाराष्ट्र",
  "Tamil Nadu": "तमिलनाडु",
  Gujarat: "गुजरात",
  Sikkim: "सिक्किम",
  Assam: "असम",
  "West Bengal": "पश्चिम बंगाल",
  "Delhi (NCT)": "दिल्ली (NCT)",
};

const STATUS_HI_MAP: Record<string, string> = {
  Approved: "स्वीकृत",
  Confirmed: "पुष्ट",
  Completed: "पूर्ण",
  Pending: "लंबित",
  "Pending Review": "समीक्षाधीन",
  Rejected: "अस्वीकृत",
  Cancelled: "रद्द",
  Open: "सक्रिय",
  Paid: "भुगतान पूर्ण",
  Unpaid: "अदत्त",
  EscrowPaid: "एस्क्रो सुरक्षित",
  Disbursed: "वितरित",
  Shortlisted: "शॉर्टलिस्टेड",
  Accepted: "स्वीकृत",
};

export function trCategory(cat: string, lang: Language): string {
  if (lang !== "hi") return cat;
  return CATEGORY_HI_MAP[cat] || cat;
}

export function trState(state: string, lang: Language): string {
  if (lang !== "hi") return state;
  return STATE_HI_MAP[state] || state;
}

export function trStatus(status: string, lang: Language): string {
  if (lang !== "hi") return status;
  return STATUS_HI_MAP[status] || status;
}

const SLIDE_TEXT_HI: Record<string, string> = {
  "Sacred Himalayan Yatras & Kedarnath Trails": "पावन हिमालयी यात्राएं एवं केदारनाथ ट्रेल्स",
  "Experience divine morning aartis, high-altitude alpine stays, and verified mountain captains starting from Rishikesh Tapovan.": "ऋषिकेश तपोवन से शुरू होने वाली दिव्य सुबह की आरती, अल्पाइन स्टे और सत्यापित पहाड़ी लीडर्स का अनुभव लें।",
  "Uttarakhand • 5-Day Packages": "उत्तराखंड • 5-दिवसीय पैकेज",
  "View Kedarnath Trips": "केदारनाथ यात्राएं देखें",
  "Palaces, Forts & Desert Safaris in Rajasthan": "राजस्थान के शाही महल, किले और डेजर्ट सफारी",
  "Palaces, Forts & Desert Shoots in Rajasthan": "राजस्थान के शाही महल, किले और डेजर्ट शूट्स",
  "Walk through Amber Fort, Jaisalmer sand dunes, and colorful Johari bazaars with local historians & creators.": "स्थानीय इतिहासकारों व क्रिएटर्स के साथ आमेर किले, जैसलमेर रेत के टीलों और जौहरी बाजार की सैर करें।",
  "Rajasthan • Verified Creators": "राजस्थान • सत्यापित क्रिएटर्स",
  "Rajasthan • Verified Heritage Creators": "राजस्थान • सत्यापित हेरिटेज क्रिएटर्स",
  "Rajasthan Creators": "राजस्थान क्रिएटर्स देखें",
  "Munnar Tea Hills & Alleppey Houseboats": "मुन्नार की चाय पहाड़ियां और अलेप्पी हाउसबोट",
  "Munnar Tea Hills & Alleppey Houseboat Shoots": "मुन्नार चाय पहाड़ियां और अलेप्पी हाउसबोट शूट",
  "Glide through peaceful Vembanad backwaters and taste authentic Malabar cuisine with native Malayalam creators.": "शांत वेम्बनाड बैकवाटर्स में नाव की सवारी करें और स्थानीय मलयालम क्रिएटर्स के साथ केरल व्यंजनों का आनंद लें।",
  "God's Own Country • Kerala": "ईश्वर का अपना देश • केरल",
  "Discover Kerala": "केरल देखें",
  "Discover Kerala Creators": "केरल क्रिएटर्स देखें",
  "Spiti Valley & Ladakh High-Pass Expeditions": "स्पीति वैली और लद्दाख हाई-पास यात्राएं",
  "High-altitude 4x4 road trips across Kaza, Key Monastery, Pangong Tso, and the world's highest post office at Hikkim.": "काजा, की मोनेस्ट्री, पैंगोंग त्सो और हिक्किम में दुनिया के सबसे ऊंचे डाकघर की रोमांचक 4x4 रोड ट्रिप।",
  "Himachal & Ladakh • Multi-Day Circuits": "हिमाचल और लद्दाख • बहु-दिवसीय सर्किट",
  "View Spiti Expeditions": "स्पीति यात्राएं देखें",
  "Subah-e-Banaras & Ancient Kashi Spiritual Walks": "सुबह-ए-बनारस और प्राचीन काशी आध्यात्मिक यात्रा",
  "Subah-e-Banaras & Ancient Kashi Spiritual Shoots": "सुबह-ए-बनारस और प्राचीन काशी शूट्स",
  "Witness ethereal Dashashwamedh Ganga Aarti, silk weavers of Chowk, and sunrise boat rides along sacred ghats.": "दशाश्वमेध घाट की अलौकिक गंगा आरती, चौक के रेशम बुनकर और पावन घाटों पर सूर्योदय नौका विहार का आनंद लें।",
  "Uttar Pradesh • Cinematic Shoots": "उत्तर प्रदेश • सिनेमैटिक शूट्स",
  "Uttar Pradesh • Spiritual Walks": "उत्तर प्रदेश • आध्यात्मिक यात्राएं",
  "Find Varanasi Creators": "वाराणसी क्रिएटर्स खोजें",
  "Goa Coastal Sunsets & Heritage Trails": "गोवा के तटीय सनसेट और हेरिटेज ट्रेल्स",
  "Explore hidden Fontainhas quarters and golden beaches with local experts": "स्थानीय विशेषज्ञों के साथ छिपे हुए फोंटेनहास क्वार्टर और सुनहरे समुद्र तटों की सैर करें।",
  "Goa • 3 Days": "गोवा • 3 दिन",
  "Explore Goa": "गोवा घूमें",
  "Explore Now": "अभी देखें",
};

export function trSlideText(text: string | null | undefined, lang: Language): string {
  if (!text) return "";
  if (lang !== "hi") return text;
  return SLIDE_TEXT_HI[text] || text;
}

export function getTranslation(key: string, lang: Language, fallback?: string): string {
  const item = translations[key];
  if (!item) return fallback || key;
  return item[lang] || item.en || fallback || key;
}
