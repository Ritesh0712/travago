export interface IndianStateInfo {
  state: string;
  region: string;
  hubs: string;
  languages: string;
  bestSeason: string;
  highlight: string;
  image: string;
}

export const INDIAN_STATES_DIRECTORY: IndianStateInfo[] = [
  {
    state: "Rajasthan",
    region: "North India",
    hubs: "Jaipur, Udaipur, Jodhpur, Jaisalmer, Pushkar",
    languages: "Hindi, Rajasthani, English",
    bestSeason: "Oct – Mar",
    highlight: "Forts, desert camps, heritage havelis & royal crafts",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Kerala",
    region: "South India",
    hubs: "Kochi, Munnar, Alleppey, Wayanad, Varkala",
    languages: "Malayalam, English, Hindi",
    bestSeason: "Sep – Mar",
    highlight: "Backwater houseboats, spice hills & Ayurveda",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Uttar Pradesh",
    region: "North India",
    hubs: "Varanasi, Agra, Lucknow, Ayodhya, Mathura",
    languages: "Hindi, Awadhi, Urdu, English",
    bestSeason: "Oct – Mar",
    highlight: "Ganga Aarti ghats, Mughal architecture & Awadhi cuisine",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Ladakh",
    region: "Himalayas (UT)",
    hubs: "Leh, Nubra Valley, Pangong, Hanle, Zanskar",
    languages: "Ladakhi, Hindi, English",
    bestSeason: "May – Sep",
    highlight: "High-altitude passes, monasteries & Inner Line permits",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Goa",
    region: "West Coast",
    hubs: "Panaji, Fontainhas, Old Goa, Calangute, Palolem",
    languages: "Konkani, Marathi, English, Hindi",
    bestSeason: "Nov – Feb",
    highlight: "Indo-Portuguese quarters, coastal trails & seafood",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Maharashtra",
    region: "West India",
    hubs: "Mumbai, Pune, Chhatrapati Sambhaji Nagar, Nashik",
    languages: "Marathi, Hindi, English",
    bestSeason: "Oct – Feb",
    highlight: "Art Deco heritage, street food walks & UNESCO caves",
    image:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Uttarakhand",
    region: "Himalayas",
    hubs: "Rishikesh, Haridwar, Kedarnath, Nainital, Mussoorie",
    languages: "Hindi, Garhwali, Kumaoni, English",
    bestSeason: "Mar – Jun, Sep – Nov",
    highlight: "Himalayan treks, yoga retreats & Ganga river trails",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "West Bengal",
    region: "East India",
    hubs: "Darjeeling, Kolkata, Kalimpong, Sundarbans",
    languages: "Bengali, Nepali, Hindi, English",
    bestSeason: "Oct – Apr",
    highlight: "Darjeeling tea estates, Himalayan rail & heritage walks",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
  },
];

export const EXTRA_STATES_METADATA: IndianStateInfo[] = [
  {
    state: "Himachal Pradesh",
    region: "Himalayas",
    hubs: "Manali, Shimla, Spiti Valley, Kasol, Dharamshala",
    languages: "Hindi, Pahari, English",
    bestSeason: "Mar – Jun, Oct – Feb",
    highlight: "Alpine passes, Spiti 4x4 circuits, pine valleys & snow peaks",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Meghalaya",
    region: "Northeast India",
    hubs: "Shillong, Cherrapunji, Dawki, Mawlynnong",
    languages: "Khasi, English, Hindi",
    bestSeason: "Oct – May",
    highlight: "Living root bridges, crystal Umngot river & misty canyons",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Jammu & Kashmir (UT)",
    region: "Himalayas (UT)",
    hubs: "Srinagar, Gulmarg, Pahalgam, Sonamarg",
    languages: "Kashmiri, Urdu, Hindi, English",
    bestSeason: "Apr – Oct, Dec – Feb",
    highlight: "Dal Lake shikaras, alpine meadows & snow gondola trails",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Karnataka",
    region: "South India",
    hubs: "Coorg, Hampi, Bengaluru, Gokarna, Chikmagalur",
    languages: "Kannada, English, Hindi",
    bestSeason: "Oct – Mar",
    highlight: "UNESCO Hampi ruins, coffee estates & Arabian Sea beaches",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Tamil Nadu",
    region: "South India",
    hubs: "Ooty, Kodaikanal, Madurai, Mahabalipuram, Pondicherry border",
    languages: "Tamil, English, Hindi",
    bestSeason: "Nov – Mar",
    highlight: "Dravidian temple architecture, Nilgiri hills & coastal heritage",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Sikkim",
    region: "Northeast Himalayas",
    hubs: "Gangtok, Lachung, Pelling, Nathula, Gurudongmar",
    languages: "Nepali, Bhutia, Hindi, English",
    bestSeason: "Mar – Jun, Oct – Dec",
    highlight: "Kanchenjunga panoramas, glacial lakes & Buddhist monasteries",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Andaman & Nicobar Islands (UT)",
    region: "Islands (UT)",
    hubs: "Port Blair, Havelock Island, Neil Island, Baratang",
    languages: "Hindi, Bengali, Tamil, English",
    bestSeason: "Nov – Apr",
    highlight: "Turquoise coral reefs, Radhanagar beach & scuba diving",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Gujarat",
    region: "West India",
    hubs: "Kutch, Gir, Somnath, Dwarka, Ahmedabad",
    languages: "Gujarati, Hindi, English",
    bestSeason: "Nov – Feb",
    highlight: "White Rann desert festival, Asiatic lions & coastal shrines",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Madhya Pradesh",
    region: "Central India",
    hubs: "Khajuraho, Ujjain, Pachmarhi, Bandhavgarh, Indore",
    languages: "Hindi, Bundeli, English",
    bestSeason: "Oct – Mar",
    highlight: "Tiger reserves, ancient Khajuraho temples & Mahakal trails",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
  },
  {
    state: "Delhi (NCT)",
    region: "North India (NCT)",
    hubs: "Old Delhi, Mehrauli, Humayun's Tomb, Connaught Place",
    languages: "Hindi, English, Punjabi",
    bestSeason: "Oct – Mar",
    highlight: "Mughal monuments, heritage food walks & studio hubs",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80",
  },
];

export function normalizeStateKey(stateName: string): string {
  const cleaned = stateName.trim().toLowerCase().replace(/\s*\(ut\)|\s*\(nct\)/gi, "").trim();
  if (cleaned === "jammu and kashmir" || cleaned === "jammu & kashmir" || cleaned === "kashmir") {
    return "jammu & kashmir";
  }
  return cleaned;
}

export function canonicalizeIndianState(stateName: string): string {
  const norm = normalizeStateKey(stateName);
  const found = ALL_INDIAN_STATES_AND_UTS.find(
    (s) => normalizeStateKey(s) === norm
  );
  return found || stateName.trim();
}

export interface StateOverride {
  image?: string;
  hubs?: string;
  highlight?: string;
  bestSeason?: string;
}

export function getStateDirectoryInfo(
  stateName: string,
  stateOverrides?: Record<string, StateOverride>
): IndianStateInfo {
  const norm = normalizeStateKey(stateName);
  const canonical = canonicalizeIndianState(stateName);
  const allRich = [...INDIAN_STATES_DIRECTORY, ...EXTRA_STATES_METADATA];
  const matched = allRich.find((item) => normalizeStateKey(item.state) === norm);

  const base: IndianStateInfo = matched
    ? {
        ...matched,
        state: canonicalizeIndianState(matched.state),
      }
    : {
        state: canonical,
        region: canonical.includes("(UT)") ? "Union Territory" : "India",
        hubs: (CITIES_BY_STATE[canonical] || []).slice(0, 4).join(", ") || canonical,
        languages: "Hindi, Regional, English",
        bestSeason: "Oct – Mar",
        highlight: `Verified travel creators, curated trails & local shoots in ${canonical.replace(/\s*\(UT\)/i, "")}`,
        image:
          "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80",
      };

  if (stateOverrides) {
    const override =
      stateOverrides[base.state] ||
      stateOverrides[stateName] ||
      Object.entries(stateOverrides).find(
        ([k]) => normalizeStateKey(k) === norm
      )?.[1];
    if (override) {
      return {
        ...base,
        image: override.image?.trim() || base.image,
        hubs: override.hubs?.trim() || base.hubs,
        highlight: override.highlight?.trim() || base.highlight,
        bestSeason: override.bestSeason?.trim() || base.bestSeason,
      };
    }
  }

  return base;
}

/**
 * Complete list of all 28 States and 8 Union Territories in India (Total 36).
 */
export const ALL_INDIAN_STATES_AND_UTS = [
  "Andaman & Nicobar Islands (UT)",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh (UT)",
  "Chhattisgarh",
  "Dadra & Nagar Haveli and Daman & Diu (UT)",
  "Delhi (NCT)",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu & Kashmir (UT)",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh (UT)",
  "Lakshadweep (UT)",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry (UT)",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

export type IndianStateName = (typeof ALL_INDIAN_STATES_AND_UTS)[number];

/**
 * Comprehensive mapping of every Indian State / Union Territory to its major cities, towns & destinations.
 */
export const CITIES_BY_STATE: Record<string, string[]> = {
  "Andaman & Nicobar Islands (UT)": [
    "Port Blair",
    "Havelock Island (Swaraj Dweep)",
    "Neil Island (Shaheed Dweep)",
    "Baratang",
    "Diglipur",
    "Rangat",
    "Mayabunder",
    "Ross Island",
    "Wandoor",
  ],
  "Andhra Pradesh": [
    "Visakhapatnam",
    "Vijayawada",
    "Tirupati",
    "Guntur",
    "Nellore",
    "Kurnool",
    "Rajahmundry",
    "Kakinada",
    "Kadapa",
    "Anantapur",
    "Amaravati",
    "Srisailam",
    "Araku Valley",
    "Lepakshi",
    "Machilipatnam",
    "Eluru",
    "Chittoor",
    "Ongole",
  ],
  "Arunachal Pradesh": [
    "Itanagar",
    "Tawang",
    "Ziro",
    "Pasighat",
    "Bomdila",
    "Bhalukpong",
    "Roing",
    "Dirang",
    "Tezu",
    "Namdapha",
    "Along (Aalo)",
    "Mechuka",
    "Namsai",
  ],
  Assam: [
    "Guwahati",
    "Tezpur",
    "Jorhat",
    "Dibrugarh",
    "Silchar",
    "Kaziranga",
    "Majuli Island",
    "Sivasagar",
    "Nagaon",
    "Haflong",
    "Manas National Park",
    "Tinsukia",
    "Bongaigaon",
    "Barpeta",
    "Dhubri",
    "Golaghat",
  ],
  Bihar: [
    "Patna",
    "Gaya",
    "Bodh Gaya",
    "Rajgir",
    "Nalanda",
    "Bhagalpur",
    "Muzaffarpur",
    "Darbhanga",
    "Vaishali",
    "Purnia",
    "Sasaram",
    "Begusarai",
    "Munger",
    "Katihar",
    "Madhubani",
    "Bettiah",
    "Motihari",
  ],
  "Chandigarh (UT)": [
    "Chandigarh",
    "Sukhna Lake Hub",
    "Rock Garden Precinct",
    "Sector 17 Plaza",
    "Manimajra",
  ],
  Chhattisgarh: [
    "Raipur",
    "Bilaspur",
    "Jagdalpur",
    "Bhilai",
    "Durg",
    "Korba",
    "Bastar",
    "Ambikapur",
    "Chitrakote",
    "Rajnandgaon",
    "Kanker",
    "Dhamtari",
    "Mainpat",
  ],
  "Dadra & Nagar Haveli and Daman & Diu (UT)": [
    "Daman",
    "Diu",
    "Silvassa",
    "Nagoa Beach",
    "Khanvel",
    "Dudhani",
  ],
  "Delhi (NCT)": [
    "New Delhi",
    "Central Delhi (Connaught Place)",
    "Old Delhi (Chandni Chowk)",
    "South Delhi (Hauz Khas & Saket)",
    "North Delhi (Civil Lines)",
    "Dwarka",
    "Vasant Kunj",
    "Rohini",
    "Noida Border / East Delhi",
    "Aerocity",
    "Karol Bagh",
  ],
  Goa: [
    "Panaji",
    "Margao",
    "Vasco da Gama",
    "Mapusa",
    "Calangute",
    "Candolim",
    "Baga",
    "Anjuna",
    "Colva",
    "Old Goa",
    "Ponda",
    "Morjim",
    "Palolem",
    "Arambol",
    "Vagator",
    "Cavelossim",
    "Benaulim",
    "Agonda",
  ],
  Gujarat: [
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Bhavnagar",
    "Jamnagar",
    "Junagadh",
    "Gandhinagar",
    "Bhuj",
    "Kutch (Rann of Kutch)",
    "Somnath",
    "Dwarka",
    "Porbandar",
    "Gir National Park (Sasan Gir)",
    "Saputara",
    "Statue of Unity (Kevadia)",
    "Anand",
    "Patan",
    "Champaner",
    "Morbi",
  ],
  Haryana: [
    "Gurugram (Gurgaon)",
    "Faridabad",
    "Panipat",
    "Ambala",
    "Karnal",
    "Hisar",
    "Rohtak",
    "Kurukshetra",
    "Panchkula",
    "Sonipat",
    "Yamunanagar",
    "Sirsa",
    "Bahadurgarh",
    "Pinjore",
    "Morni Hills",
  ],
  "Himachal Pradesh": [
    "Shimla",
    "Manali",
    "Dharamshala",
    "McLeod Ganj",
    "Kullu",
    "Kaza (Spiti Valley)",
    "Dalhousie",
    "Kasol & Parvati Valley",
    "Jibhi & Tirthan Valley",
    "Bir Billing",
    "Chamba",
    "Solan",
    "Mandi",
    "Kalka",
    "Kinnaur (Kalpa & Sangla)",
    "Khajjiar",
    "Narkanda",
    "Palampur",
    "Kufri",
    "Mashobra",
    "Chitkul",
  ],
  "Jammu & Kashmir (UT)": [
    "Srinagar",
    "Gulmarg",
    "Pahalgam",
    "Sonamarg",
    "Jammu",
    "Katra (Mata Vaishno Devi)",
    "Patnitop",
    "Doodhpathri",
    "Anantnag",
    "Yusmarg",
    "Bhaderwah",
    "Baramulla",
    "Aru Valley",
    "Betaab Valley",
    "Kupwara",
    "Udhampur",
  ],
  Jharkhand: [
    "Ranchi",
    "Jamshedpur",
    "Dhanbad",
    "Bokaro Steel City",
    "Deoghar",
    "Hazaribagh",
    "Netarhat",
    "Giridih",
    "Dumka",
    "Chaibasa",
    "Betla National Park",
  ],
  Karnataka: [
    "Bengaluru",
    "Mysuru (Mysore)",
    "Hampi",
    "Gokarna",
    "Coorg (Madikeri)",
    "Mangaluru",
    "Chikmagalur",
    "Udupi",
    "Hubballi-Dharwad",
    "Belagavi",
    "Badami",
    "Dandeli",
    "Kabini",
    "Bandipur",
    "Hassan (Belur-Halebidu)",
    "Shimoga",
    "Bijapur (Vijayapura)",
    "Murudeshwar",
    "Nagarhole",
    "Sakleshpur",
  ],
  Kerala: [
    "Kochi",
    "Thiruvananthapuram",
    "Munnar",
    "Alleppey (Alappuzha)",
    "Wayanad",
    "Varkala",
    "Thekkady (Periyar)",
    "Kozhikode",
    "Kovalam",
    "Thrissur",
    "Bekal",
    "Kumarakom",
    "Kannur",
    "Vagamon",
    "Athirappilly",
    "Palakkad",
    "Kollam",
    "Marari",
    "Ponmudi",
  ],
  "Ladakh (UT)": [
    "Leh",
    "Nubra Valley (Hunder & Diskit)",
    "Pangong Tso",
    "Tso Moriri",
    "Kargil",
    "Zanskar Valley (Padum)",
    "Hanle",
    "Turtuk",
    "Khardung La",
    "Alchi",
    "Hemis",
    "Lamayuru",
    "Uleytokpo",
  ],
  "Lakshadweep (UT)": [
    "Kavaratti",
    "Agatti Island",
    "Bangaram Island",
    "Minicoy Island",
    "Kadmat Island",
    "Kalpeni Island",
    "Andrott",
  ],
  "Madhya Pradesh": [
    "Bhopal",
    "Indore",
    "Gwalior",
    "Jabalpur",
    "Ujjain",
    "Khajuraho",
    "Pachmarhi",
    "Bandhavgarh",
    "Kanha National Park",
    "Orchha",
    "Sanchi",
    "Mandu",
    "Bhedaghat",
    "Pench National Park",
    "Shivpuri",
    "Rewa",
    "Omkareshwar",
    "Maheshwar",
    "Chhatarpur",
  ],
  Maharashtra: [
    "Mumbai",
    "Pune",
    "Nagpur",
    "Nashik",
    "Chhatrapati Sambhaji Nagar (Aurangabad)",
    "Lonavala & Khandala",
    "Mahabaleshwar",
    "Alibaug",
    "Shirdi",
    "Kolhapur",
    "Panchgani",
    "Matheran",
    "Lavasa",
    "Tadoba National Park",
    "Ratnagiri",
    "Sindhudurg & Tarkarli",
    "Solapur",
    "Amravati",
    "Thane",
    "Navi Mumbai",
    "Igatpuri",
  ],
  Manipur: [
    "Imphal",
    "Loktak Lake (Sendra)",
    "Moirang",
    "Ukhrul",
    "Churachandpur",
    "Chandel",
    "Senapati",
    "Tamenglong",
    "Moreh",
  ],
  Meghalaya: [
    "Shillong",
    "Cherrapunji (Sohra)",
    "Dawki (Umngot River)",
    "Mawlynnong",
    "Jowai",
    "Nongpoh",
    "Tura",
    "Mawsynram",
    "Laitlum Canyons",
    "Nongriat",
  ],
  Mizoram: [
    "Aizawl",
    "Lunglei",
    "Champhai",
    "Serchhip",
    "Kolasib",
    "Reiek",
    "Hmuifang",
    "Vantawng Falls",
    "Lawngtlai",
  ],
  Nagaland: [
    "Kohima",
    "Dimapur",
    "Mokokchung",
    "Mon",
    "Dzukou Valley",
    "Wokha",
    "Tuensang",
    "Phek",
    "Khonoma",
  ],
  Odisha: [
    "Bhubaneswar",
    "Puri",
    "Cuttack",
    "Konark",
    "Rourkela",
    "Sambalpur",
    "Chilika Lake",
    "Berhampur",
    "Gopalpur-on-Sea",
    "Simlipal National Park",
    "Bhadrak",
    "Balasore",
    "Dhauli",
    "Koraput",
  ],
  "Puducherry (UT)": [
    "Puducherry (Pondicherry)",
    "White Town (French Quarter)",
    "Auroville",
    "Karaikal",
    "Mahe",
    "Yanam",
    "Paradise Beach Hub",
  ],
  Punjab: [
    "Amritsar",
    "Ludhiana",
    "Jalandhar",
    "Patiala",
    "Bathinda",
    "Pathankot",
    "Mohali (SAS Nagar)",
    "Anandpur Sahib",
    "Kapurthala",
    "Hoshiarpur",
    "Firozpur",
    "Batala",
    "Abohar",
  ],
  Rajasthan: [
    "Jaipur",
    "Udaipur",
    "Jodhpur",
    "Jaisalmer",
    "Pushkar",
    "Bikaner",
    "Mount Abu",
    "Ajmer",
    "Sawai Madhopur (Ranthambore)",
    "Bharatpur",
    "Alwar",
    "Chittorgarh",
    "Kumbhalgarh",
    "Mandawa",
    "Bundi",
    "Shekhawati",
    "Kota",
    "Sikar",
    "Bhilwara",
    "Barmer",
    "Nathdwara",
  ],
  Sikkim: [
    "Gangtok",
    "Pelling",
    "Lachung",
    "Lachen",
    "Yumthang Valley",
    "Ravangla",
    "Namchi",
    "Yuksom",
    "Zuluk",
    "Nathu La Pass Hub",
    "Geyzing",
    "Singtam",
    "Aritar",
  ],
  "Tamil Nadu": [
    "Chennai",
    "Madurai",
    "Coimbatore",
    "Ooty (Udhagamandalam)",
    "Kodaikanal",
    "Rameswaram",
    "Kanyakumari",
    "Tiruchirappalli (Trichy)",
    "Thanjavur",
    "Mahabalipuram (Mamallapuram)",
    "Salem",
    "Tirunelveli",
    "Vellore",
    "Chidambaram",
    "Yercaud",
    "Tiruvannamalai",
    "Erode",
    "Dindigul",
    "Kanchipuram",
    "Coonoor",
  ],
  Telangana: [
    "Hyderabad",
    "Warangal",
    "Nizamabad",
    "Karimnagar",
    "Khammam",
    "Ramagundam",
    "Nagarjuna Sagar",
    "Bhadrachalam",
    "Secunderabad",
    "Mahbubnagar",
    "Nalgonda",
    "Adilabad",
  ],
  Tripura: [
    "Agartala",
    "Udaipur (Tripura)",
    "Unakoti",
    "Dharmanagar",
    "Kailashahar",
    "Neermahal (Melaghar)",
    "Ambassa",
    "Belonia",
    "Jampui Hills",
  ],
  "Uttar Pradesh": [
    "Varanasi",
    "Agra",
    "Lucknow",
    "Ayodhya",
    "Prayagraj (Allahabad)",
    "Mathura",
    "Vrindavan",
    "Kanpur",
    "Noida",
    "Greater Noida",
    "Ghaziabad",
    "Jhansi",
    "Bareilly",
    "Meerut",
    "Aligarh",
    "Gorakhpur",
    "Sarnath",
    "Kushinagar",
    "Fatehpur Sikri",
    "Mirzapur",
    "Moradabad",
    "Saharanpur",
    "Chitrakoot",
  ],
  Uttarakhand: [
    "Rishikesh",
    "Haridwar",
    "Dehradun",
    "Mussoorie",
    "Nainital",
    "Kedarnath",
    "Badrinath",
    "Chopta & Tungnath",
    "Auli & Joshimath",
    "Jim Corbett (Ramnagar)",
    "Almora",
    "Ranikhet",
    "Kausani",
    "Lansdowne",
    "Dhanaulti",
    "Gangotri",
    "Yamunotri",
    "Tehri Garhwal",
    "Valley of Flowers & Hemkund",
    "Pithoragarh",
    "Mukteshwar",
    "Bhimtal",
    "Sonprayag & Guptkashi",
    "Rudraprayag",
    "Devprayag",
  ],
  "West Bengal": [
    "Kolkata",
    "Darjeeling",
    "Siliguri",
    "Kalimpong",
    "Sundarbans",
    "Digha",
    "Santiniketan (Bolpur)",
    "Howrah",
    "Asansol",
    "Durgapur",
    "Murshidabad",
    "Kurseong",
    "Mirik",
    "Dooars & Lataguri",
    "Bishnupur",
    "Mandarmoni",
    "Malda",
  ],
};

/**
 * All 22 Scheduled Indian Languages + Major Regional Dialects and Travel Languages.
 */
export const INDIAN_LANGUAGES_LIST = [
  "Hindi",
  "English",
  "Bengali",
  "Marathi",
  "Telugu",
  "Tamil",
  "Gujarati",
  "Urdu",
  "Kannada",
  "Odia",
  "Malayalam",
  "Punjabi",
  "Assamese",
  "Maithili",
  "Santali",
  "Kashmiri",
  "Nepali",
  "Konkani",
  "Sindhi",
  "Dogri",
  "Manipuri (Meitei)",
  "Bodo",
  "Sanskrit",
  "Rajasthani (Marwari / Mewari)",
  "Garhwali",
  "Kumaoni",
  "Ladakhi (Bhoti)",
  "Khasi",
  "Garo",
  "Mizo",
  "Tulu",
  "Kodava",
  "Bhojpuri",
  "Chhattisgarhi",
  "Haryanvi",
  "Awadhi",
];

/**
 * Returns a sorted unique list of all Indian cities across all states and UTs.
 */
export const ALL_INDIAN_CITIES: string[] = Array.from(
  new Set(Object.values(CITIES_BY_STATE).flat())
).sort((a, b) => a.localeCompare(b));

/**
 * Get cities for a given state name (with flexible case/trim fallback).
 */
export function getCitiesForState(stateName: string): string[] {
  if (!stateName) return [];
  const clean = stateName.trim().toLowerCase();
  for (const [st, cities] of Object.entries(CITIES_BY_STATE)) {
    if (st.toLowerCase() === clean || clean.includes(st.toLowerCase()) || st.toLowerCase().includes(clean)) {
      return cities;
    }
  }
  return [];
}

/**
 * Get state name for a city (if found).
 */
export function getStateForCity(cityName: string): string | undefined {
  if (!cityName) return undefined;
  const clean = cityName.trim().toLowerCase();
  for (const [st, cities] of Object.entries(CITIES_BY_STATE)) {
    if (cities.some((c) => c.toLowerCase() === clean || c.toLowerCase().includes(clean))) {
      return st;
    }
  }
  return undefined;
}

export const INDIA_TRAVEL_FACTS = [
  {
    label: "Official Currency",
    value: "Indian Rupee (INR ₹)",
    detail: "UPI QR accepted across metros, towns, and rural homestays.",
  },
  {
    label: "Time Zone",
    value: "IST (UTC +05:30)",
    detail: "Single national time zone across all 28 States & 8 Union Territories.",
  },
  {
    label: "Tourist Helpline",
    value: "1363 / 1800-11-1363",
    detail: "24×7 multilingual Ministry of Tourism helpline + Emergency 112.",
  },
  {
    label: "Emergency Dial",
    value: "112 (Police, Fire, Ambulance)",
    detail: "Toll-free emergency pan-India dispatch.",
  },
];
