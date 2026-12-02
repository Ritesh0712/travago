import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Enriching Travago India database with comprehensive showcase data...");
  const passwordHash = await bcrypt.hash("Password123!", 10);

  // 1. Ensure Demo Travellers & Planners exist
  const planner1 = await prisma.user.upsert({
    where: { email: "planner@travago.in" },
    update: {},
    create: {
      name: "Rahul Bisht (Himalayan Trails)",
      email: "planner@travago.in",
      phone: "+91 98104 22110",
      passwordHash,
      role: "planner",
      profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    },
  });

  const planner2 = await prisma.user.upsert({
    where: { email: "desertplanner@travago.in" },
    update: {},
    create: {
      name: "Mahendra Singh (Rajputana Safaris)",
      email: "desertplanner@travago.in",
      phone: "+91 98290 55412",
      passwordHash,
      role: "planner",
      profilePhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    },
  });

  const traveller1 = await prisma.user.upsert({
    where: { email: "traveller@travago.in" },
    update: {},
    create: {
      name: "Rohan Verma",
      email: "traveller@travago.in",
      phone: "+91 99102 33445",
      passwordHash,
      role: "traveller",
      profilePhoto: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
    },
  });

  const traveller2 = await prisma.user.upsert({
    where: { email: "ananya@travago.in" },
    update: {},
    create: {
      name: "Ananya Iyer",
      email: "ananya@travago.in",
      phone: "+91 98401 77889",
      passwordHash,
      role: "traveller",
      profilePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    },
  });

  const traveller3 = await prisma.user.upsert({
    where: { email: "karthik@travago.in" },
    update: {},
    create: {
      name: "Karthik Nair",
      email: "karthik@travago.in",
      phone: "+91 97450 66112",
      passwordHash,
      role: "traveller",
      profilePhoto: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
    },
  });

  // 2. Add 4 Rich Approved Multi-Day Trips (if not already present by title)
  const extraTrips = [
    {
      plannerId: planner2.id,
      title: "Jaipur, Jodhpur & Jaisalmer 5-Day Royal Desert Heritage Circuit",
      originCity: "Jaipur",
      destination: "Jodhpur & Jaisalmer",
      state: "Rajasthan",
      durationDays: 5,
      price: 18999,
      maxGroupSize: 10,
      languages: "Hindi, English, Rajasthani",
      pickupPoint: "Jaipur Junction Railway Station / Airport",
      coverImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
      galleryImages: JSON.stringify([
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
      ]),
      summary:
        "Explore Amber Fort, Blue City alleyways of Mehrangarh, and golden Sam Sand Dunes with boutique haveli stays, camel safaris, and cultural folk evenings.",
      inclusions:
        "3 Nights Heritage Havelis + 1 Night Luxury Desert Camp, Breakfast & Dinner, AC Innova Crysta, Camel Safari & Kalbeliya Folk Show.",
      exclusions: "Monument entry tickets, lunch, airfare/rail tickets.",
      status: "Approved",
      itinerary: JSON.stringify([
        {
          day: 1,
          title: "Pink City Forts & Old Bazaar Heritage Walk",
          location: "Jaipur",
          description: "Check into heritage haveli, visit Amber Fort, Jal Mahal, and enjoy evening kachori trails at Johari Bazaar.",
          stay: "Heritage Boutique Haveli, Jaipur",
          meals: "Dinner",
          photo: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 2,
          title: "Jaipur to Jodhpur Blue City & Mehrangarh Fort",
          location: "Jodhpur",
          description: "Scenic highway drive to Jodhpur; sunset views over blue-washed homes from Mehrangarh Ramparts.",
          stay: "Stepwell View Haveli, Jodhpur",
          meals: "Breakfast & Dinner",
          photo: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 3,
          title: "Jaisalmer Golden Fort & Sam Sand Dunes Camp",
          location: "Jaisalmer",
          description: "Enter Thar Desert, camel & jeep dune bashing at sunset followed by bonfire and Rajasthani folk music.",
          stay: "Luxury Swiss Desert Tents, Sam",
          meals: "Breakfast & Traditional Dinner",
          photo: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 4,
          title: "Patwon Ki Haveli, Gadisar Lake & Kuldhara",
          location: "Jaisalmer",
          description: "Morning boat ride at Gadisar Lake, architectural tour of Sonar Quila living fort, and sunset at Kuldhara.",
          stay: "Sandstone Boutique Stay, Jaisalmer",
          meals: "Breakfast & Dinner",
          photo: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 5,
          title: "Return Transfer & Farewell Breakfast",
          location: "Jodhpur / Jaipur",
          description: "Leisurely morning tea and airport/station drop with curated desert photo memories.",
          stay: "Departure",
          meals: "Breakfast",
          photo: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
        },
      ]),
    },
    {
      plannerId: planner1.id,
      title: "Munnar Misty Tea Hills & Alleppey Houseboat 4-Day Kerala Escape",
      originCity: "Kochi",
      destination: "Munnar, Thekkady & Alleppey",
      state: "Kerala",
      durationDays: 4,
      price: 15499,
      maxGroupSize: 8,
      languages: "English, Malayalam, Hindi",
      pickupPoint: "Cochin International Airport / Ernakulam Jn",
      coverImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
      galleryImages: JSON.stringify([
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80",
      ]),
      summary:
        "Walk through rolling emerald tea plantations in Munnar, spot wildlife near Periyar, and sleep aboard a private deluxe houseboat on Vembanad backwaters.",
      inclusions:
        "Boutique Tea Estate Stay (2N), Private Deluxe Houseboat (1N), All Meals on Houseboat, Daily Breakfast, Chauffeur Sedan/SUV.",
      exclusions: "Kathakali show tickets, flights, personal expenses.",
      status: "Approved",
      itinerary: JSON.stringify([
        {
          day: 1,
          title: "Kochi to Munnar Through Cheeyappara Waterfalls",
          location: "Munnar",
          description: "Scenic climb into the Western Ghats passing cardamom hills and cascading waterfalls.",
          stay: "Tea Valley Mist Resort, Munnar",
          meals: "Dinner",
          photo: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 2,
          title: "Eravikulam National Park & Kolukkumalai Sunrise",
          location: "Munnar",
          description: "Early morning jeep ride above the clouds, tea tasting session, and Mattupetty Dam.",
          stay: "Tea Valley Mist Resort, Munnar",
          meals: "Breakfast & Dinner",
          photo: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 3,
          title: "Alleppey Traditional Kettuvallam Backwater Cruise",
          location: "Alleppey",
          description: "Board private houseboat at noon; cruise palm-fringed canals with freshly cooked Kerala Sadya.",
          stay: "Private Deluxe Houseboat, Alleppey",
          meals: "Breakfast, Lunch & Dinner",
          photo: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 4,
          title: "Fort Kochi Chinese Fishing Nets & Departure",
          location: "Kochi",
          description: "Disembark after sunrise coffee; explore Fort Kochi art cafes and drop at airport.",
          stay: "Departure",
          meals: "Breakfast",
          photo: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80",
        },
      ]),
    },
    {
      plannerId: planner1.id,
      title: "Leh, Nubra Sand Dunes & Pangong Lake 6-Day Ladakh Expedition",
      originCity: "Leh",
      destination: "Nubra Valley & Pangong Tso",
      state: "Ladakh (UT)",
      durationDays: 6,
      price: 22999,
      maxGroupSize: 12,
      languages: "Hindi, English, Ladakhi",
      pickupPoint: "Kushok Bakula Rimpochee Airport, Leh",
      coverImage: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      galleryImages: JSON.stringify([
        "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      ]),
      summary:
        "Cross Khardung La (17,982 ft), ride Bactrian camels in Hunder, and camp beside crystal-blue Pangong Tso with full oxygen backup and permits included.",
      inclusions: "Hotel & Lakeside Camps (5N), Breakfast & Dinner, Inner Line Permits, 4x4 SUV, Oxygen Cylinder & Tour Captain.",
      exclusions: "Flights to Leh, lunches, double-humped camel ride fee.",
      status: "Approved",
      itinerary: JSON.stringify([
        {
          day: 1,
          title: "Leh Arrival & High-Altitude Acclimatization",
          location: "Leh",
          description: "Rest and hydrate, evening stroll through Leh Market and Shanti Stupa sunset.",
          stay: "Himalayan Boutique Hotel, Leh",
          meals: "Dinner",
          photo: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 2,
          title: "Sham Valley, Magnetic Hill & Hall of Fame",
          location: "Leh Local",
          description: "Visit Sangam confluence of Indus & Zanskar rivers, Pathar Sahib Gurudwara, and Alchi Monastery.",
          stay: "Himalayan Boutique Hotel, Leh",
          meals: "Breakfast & Dinner",
          photo: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 3,
          title: "Khardung La Pass to Nubra Valley Silver Dunes",
          location: "Hunder, Nubra",
          description: "Drive across Khardung La, visit Diskit Maitreya Buddha statue and sunset dunes.",
          stay: "Orchard Wooden Cottages, Hunder",
          meals: "Breakfast & Dinner",
          photo: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 4,
          title: "Shyok River Route to Pangong Tso Blue Lake",
          location: "Pangong Tso",
          description: "Spectacular mountain drive via Shyok river reaching azure Pangong waters for stargazing.",
          stay: "Heated Glamping Camp, Pangong",
          meals: "Breakfast & Dinner",
          photo: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 5,
          title: "Chang La Pass, Thiksey Monastery & Leh",
          location: "Leh",
          description: "Golden sunrise on Pangong waters, return via Chang La pass stopping at Thiksey Gompa.",
          stay: "Himalayan Boutique Hotel, Leh",
          meals: "Breakfast & Dinner",
          photo: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 6,
          title: "Leh Airport Departure",
          location: "Leh",
          description: "Early morning airport transfer with unforgettable Ladakh memories.",
          stay: "Departure",
          meals: "Breakfast",
          photo: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
        },
      ]),
    },
    {
      plannerId: planner2.id,
      title: "Shillong, Cherrapunji & Dawki Crystal River 5-Day Meghalaya Yatra",
      originCity: "Guwahati",
      destination: "Shillong, Sohra & Dawki",
      state: "Meghalaya",
      durationDays: 5,
      price: 16999,
      maxGroupSize: 10,
      languages: "English, Hindi, Khasi",
      pickupPoint: "Guwahati Airport / Kamakhya Station",
      coverImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      galleryImages: JSON.stringify([
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      ]),
      summary:
        "Trek to Nongriat Double-Decker Living Root Bridges, kayak across transparent Umngot waters in Dawki, and witness Nohkalikai Falls in the abode of clouds.",
      inclusions: "Eco-Resorts & Homestays (4N), Daily Breakfast, Private SUV, Local Trek Guide at Nongriat, Dawki Boating.",
      exclusions: "Flight/rail tickets, lunches & personal tips.",
      status: "Approved",
      itinerary: JSON.stringify([
        {
          day: 1,
          title: "Guwahati to Umiam Lake & Police Bazaar Shillong",
          location: "Shillong",
          description: "Drive up lush Khasi hills, stop at Umiam Lake viewpoint, evening live-music cafe hop.",
          stay: "Pinewood Heritage Inn, Shillong",
          meals: "Breakfast",
          photo: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 2,
          title: "Laitlum Canyons & Krang Suri Blue Waterfalls",
          location: "Jowai & Sohra",
          description: "Walk dramatic canyon ridges and swim in turquoise Krang Suri waterfall pools.",
          stay: "Cliffside Eco Lodge, Cherrapunji",
          meals: "Breakfast",
          photo: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 3,
          title: "Nongriat Double Decker Root Bridge & Rainbow Falls",
          location: "Nongriat",
          description: "Guided jungle descent through Tyrna village to natural bio-engineered living bridges.",
          stay: "Cliffside Eco Lodge, Cherrapunji",
          meals: "Breakfast",
          photo: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 4,
          title: "Mawlynnong Cleanest Village & Dawki Crystal Boating",
          location: "Dawki",
          description: "Boat on crystal-clear Umngot river and camp beside serene Shnongpdeng rapids.",
          stay: "Riverside Eco Tents, Shnongpdeng",
          meals: "Breakfast & Dinner",
          photo: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        },
        {
          day: 5,
          title: "Return to Guwahati Airport",
          location: "Guwahati",
          description: "Drive back through lush tea gardens for evening flights.",
          stay: "Departure",
          meals: "Breakfast",
          photo: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
        },
      ]),
    },
  ];

  for (const trip of extraTrips) {
    const exists = await prisma.tripPackage.findFirst({ where: { title: trip.title } });
    if (!exists) {
      await prisma.tripPackage.create({ data: trip });
      console.log("Added trip:", trip.title);
    }
  }

  // 3. Add 3 Additional Creators (Varanasi, Ladakh, Meghalaya) for Pan-India Diversity
  const extraCreators = [
    {
      email: "advait.kashi@travago.in",
      name: "Advait Tiwari",
      slug: "advait-tiwari-varanasi-filmmaker",
      displayName: "Advait Tiwari",
      tagline: "Varanasi Spiritual Filmmaker & Documentary Reel Storyteller",
      bio: "Capturing raw morning aartis, Kashi riverfront boats, weavers of Banaras, and heritage spiritual stories in 4K cinema grade.",
      primaryCategory: "Travel Filmmaker",
      city: "Varanasi",
      state: "Uttar Pradesh",
      languages: "Hindi, English, Bhojpuri",
      startingPrice: 9500,
      profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
      coverImage: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
      instagramHandle: "@advait_kashi_frames",
      instagramFollowers: 94000,
      youtubeHandle: "Advait Kashi Cinema",
      youtubeSubscribers: 48000,
      ratings: 4.9,
      reviewCount: 28,
      portfolioPhoto: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
      reelThumb: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
      serviceTitle: "Subah-e-Banaras Dawn Boat & Ghat 4K Reel Shoot",
      servicePrice: 9500,
    },
    {
      email: "tashi.ladakh@travago.in",
      name: "Tashi Namgyal",
      slug: "tashi-namgyal-ladakh-expedition",
      displayName: "Tashi Namgyal",
      tagline: "Ladakh High-Altitude Expedition Photographer & FPV Pilot",
      bio: "Born in Leh with 8+ years shooting Royal Enfield rides, frozen Pangong winter trails, and monastery festivals across Ladakh & Zanskar.",
      primaryCategory: "Travel Photographer",
      city: "Leh",
      state: "Ladakh (UT)",
      languages: "Ladakhi, Hindi, English",
      startingPrice: 14000,
      profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      coverImage: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      instagramHandle: "@tashi_ladakh_lens",
      instagramFollowers: 162000,
      youtubeHandle: "Tashi High Passes",
      youtubeSubscribers: 71000,
      ratings: 5.0,
      reviewCount: 41,
      portfolioPhoto: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
      reelThumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      serviceTitle: "2-Day Leh to Pangong Moto-Vlog & Photo Package",
      servicePrice: 14000,
    },
    {
      email: "nora.shillong@travago.in",
      name: "Nora Lyngdoh",
      slug: "nora-lyngdoh-meghalaya-reels",
      displayName: "Nora Lyngdoh",
      tagline: "Northeast India Waterfall Reels & Eco-Resort Creator",
      bio: "Crafting dreamy vertical reels across Cherrapunji canyons, Arunachal monasteries, and Kaziranga eco-lodges for luxury travel brands.",
      primaryCategory: "Instagram Reel Creator",
      city: "Shillong",
      state: "Meghalaya",
      languages: "English, Khasi, Hindi",
      startingPrice: 11500,
      profileImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      coverImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      instagramHandle: "@nora_clouds_meghalaya",
      instagramFollowers: 128000,
      youtubeHandle: null,
      youtubeSubscribers: 0,
      ratings: 4.9,
      reviewCount: 19,
      portfolioPhoto: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      reelThumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      serviceTitle: "3 Viral Monsoon & Waterfall Storytelling Reels",
      servicePrice: 11500,
    },
  ];

  for (const cr of extraCreators) {
    const existing = await prisma.creatorProfile.findUnique({ where: { slug: cr.slug } });
    if (!existing) {
      const u = await prisma.user.upsert({
        where: { email: cr.email },
        update: {},
        create: {
          name: cr.name,
          email: cr.email,
          passwordHash,
          role: "creator",
          profilePhoto: cr.profileImage,
        },
      });
      await prisma.creatorProfile.create({
        data: {
          userId: u.id,
          slug: cr.slug,
          displayName: cr.displayName,
          tagline: cr.tagline,
          bio: cr.bio,
          primaryCategory: cr.primaryCategory,
          city: cr.city,
          state: cr.state,
          languages: cr.languages,
          startingPrice: cr.startingPrice,
          profileImage: cr.profileImage,
          coverImage: cr.coverImage,
          instagramHandle: cr.instagramHandle,
          instagramFollowers: cr.instagramFollowers,
          youtubeHandle: cr.youtubeHandle,
          youtubeSubscribers: cr.youtubeSubscribers,
          ratings: cr.ratings,
          reviewCount: cr.reviewCount,
          isVerified: true,
          featured: true,
          status: "Approved",
          services: {
            create: [
              {
                title: cr.serviceTitle,
                description: "Full direction, color grading, high-resolution RAW & web delivery within 72 hours.",
                price: cr.servicePrice,
                deliveryDays: 3,
                deliverables: "20 Color-Graded Photos + 2 Vertical 4K Reels",
              },
            ],
          },
          portfolios: {
            create: [
              {
                title: `${cr.city} Signature Frame`,
                category: "Landscape",
                mediaType: "image",
                mediaUrl: cr.portfolioPhoto,
                location: `${cr.city}, ${cr.state}`,
              },
              {
                title: `${cr.city} Travel Reel Showcase`,
                category: "Reel",
                mediaType: "video",
                mediaUrl: cr.reelThumb,
                thumbnailUrl: cr.reelThumb,
                location: `${cr.city}, ${cr.state}`,
              },
            ],
          },
        },
      });
      console.log("Added creator:", cr.displayName);
    }
  }

  // Ensure existing .mp4 video portfolio items have a thumbnailUrl so cards never show broken images
  const mp4Items = await prisma.creatorPortfolioItem.findMany({
    where: { mediaType: "video" },
    include: { creator: { select: { coverImage: true } } },
  });
  for (const item of mp4Items) {
    if (!item.thumbnailUrl) {
      await prisma.creatorPortfolioItem.update({
        where: { id: item.id },
        data: { thumbnailUrl: item.creator.coverImage || "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" },
      });
    }
  }

  // 4. Add 2 Extra Travel Gear Shop Items (so total = 8)
  const extraProducts = [
    {
      name: "DJI Osmo Mobile 6 Smartphone Stabilizer Gimbal",
      description: "Compact 3-axis gimbal with ActiveTrack 6.0 and built-in extension rod for butter-smooth travel vlogs and Instagram Reels.",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
      price: 11499,
      affiliateLink: "https://www.amazon.in/s?k=DJI+Osmo+Mobile+6+gimbal",
      category: "Electronics",
    },
    {
      name: "Polarized UV400 High-Altitude Glacier Sunglasses",
      description: "Wind-shielded polarized lenses engineered for Ladakh snow passes, Spiti sun glare, and desert safaris.",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      price: 1299,
      affiliateLink: "https://www.amazon.in/s?k=polarized+trekking+sunglasses+india",
      category: "Accessories",
    },
  ];
  for (const prod of extraProducts) {
    const exists = await prisma.affiliateProduct.findFirst({ where: { name: prod.name } });
    if (!exists) {
      await prisma.affiliateProduct.create({ data: prod });
      console.log("Added product:", prod.name);
    }
  }

  // 5. Add 2 Extra Campaigns (Sponsored Resort & Paid Adventure Shoot)
  const businesses = await prisma.businessProfile.findMany();
  if (businesses.length > 0) {
    const biz = businesses[0];
    const extraCampaigns = [
      {
        businessId: biz.id,
        title: "Coorg Coffee Estate Luxury Pool Villa Showcase (Sponsored Stay)",
        destination: "Madikeri, Coorg",
        state: "Karnataka",
        description: "Seeking lifestyle couple or solo travel reel creators for a 3-night hosted stay amidst misty coffee plantations.",
        categoryRequired: "Instagram Reel Creator",
        budget: 28000,
        travelStartDate: "2027-01-15",
        travelEndDate: "2027-01-25",
        deliverables: "3 Aesthetic Reels + 12 Story Frames + 10 High-Res Villa Photos",
        creatorsRequired: 2,
        deadline: "2027-01-05",
        status: "Open",
        isSponsoredTrip: true,
        isBarter: false,
        accommodationDetails: "3 Nights Private Pool Villa + Farm-to-Table Meals Included",
        mealsIncluded: true,
        travelCovered: true,
      },
      {
        businessId: biz.id,
        title: "Winter Snow Spiti & Ladakh 4x4 Expedition Documentary",
        destination: "Leh & Kaza",
        state: "Ladakh (UT)",
        description: "Hiring an experienced drone pilot and expedition filmmaker to document our flagship Himalayan winter overland convoy.",
        categoryRequired: "Drone Videographer",
        budget: 75000,
        travelStartDate: "2027-02-01",
        travelEndDate: "2027-02-12",
        deliverables: "2-Minute Brand Film (4K) + 4 Vertical Reels + Full RAW Footage",
        creatorsRequired: 1,
        deadline: "2027-01-18",
        status: "Open",
        isSponsoredTrip: false,
        isBarter: false,
        accommodationDetails: "All expedition stays, 4x4 seats & permits fully sponsored",
        mealsIncluded: true,
        travelCovered: true,
      },
    ];

    for (const camp of extraCampaigns) {
      const exists = await prisma.campaign.findFirst({ where: { title: camp.title } });
      if (!exists) {
        await prisma.campaign.create({ data: camp });
        console.log("Added campaign:", camp.title);
      }
    }
  }

  // 6. Seed Verified Client Reviews (MarketplaceReview) if 0 exist!
  const existingReviewsCount = await prisma.marketplaceReview.count();
  const allCreators = await prisma.creatorProfile.findMany({ include: { services: { take: 1 } } });
  const existingBookingsCount = await prisma.marketplaceBooking.count();

  if (existingReviewsCount === 0 && allCreators.length >= 3) {
    const reviewers = [traveller1, traveller2, traveller3];
    const sampleReviewsData = [
      {
        creator: allCreators[0],
        reviewer: reviewers[0],
        rating: 5,
        title: "Luxury Resort Heritage Reel Shoot",
        location: "Jaipur, Rajasthan",
        amount: 15000,
        comment:
          "Delivered crisp golden-hour Reels and architectural stills ahead of schedule. Our resort booking inquiries jumped noticeably the very week we posted!",
      },
      {
        creator: allCreators[1],
        reviewer: reviewers[1],
        rating: 5,
        title: "4K FPV Coastal Sunset Aerial Package",
        location: "South Goa",
        amount: 18500,
        comment:
          "Super smooth FPV drone sequences over Palolem cliffs without disturbing hotel guests. Extremely professional briefing and color grading.",
      },
      {
        creator: allCreators[2],
        reviewer: reviewers[2],
        rating: 5,
        title: "Sunrise Couple & Portrait Session",
        location: "Alleppey, Kerala",
        amount: 12000,
        comment:
          "Made our family trip completely effortless. Knew every quiet canal dock at dawn and delivered 45 magazine-worthy edited frames in 48 hours.",
      },
      {
        creator: allCreators[Math.min(3, allCreators.length - 1)],
        reviewer: reviewers[0],
        rating: 5,
        title: "High-Altitude Expedition Documentary",
        location: "Manali, Himachal Pradesh",
        amount: 21000,
        comment:
          "Shot steady 4K sequences even in freezing mountain wind! Travago Pay escrow made milestone release effortless and safe.",
      },
      {
        creator: allCreators[Math.min(4, allCreators.length - 1)],
        reviewer: reviewers[1],
        rating: 4,
        title: "Boutique Cafe & Culture Visual Story",
        location: "Udaipur, Rajasthan",
        amount: 11000,
        comment:
          "Authentic storytelling and warm skin tones across every photo. Highly recommended for hospitality brands across India.",
      },
      {
        creator: allCreators[Math.min(5, allCreators.length - 1)],
        reviewer: reviewers[2],
        rating: 5,
        title: "Spiritual Ghats Dawn Reel Production",
        location: "Varanasi, Uttar Pradesh",
        amount: 9500,
        comment:
          "Knew exact boat timings before the morning crowd and captured breathtaking Subah-e-Banaras visuals.",
      },
    ];

    for (let i = 0; i < sampleReviewsData.length; i++) {
      const item = sampleReviewsData[i];
      const booking = await prisma.marketplaceBooking.create({
        data: {
          creatorId: item.creator.id,
          serviceId: item.creator.services[0]?.id || null,
          clientUserId: item.reviewer.id,
          bookingType: "Direct",
          title: item.title,
          location: item.location,
          startDate: "2026-10-18",
          requirements: "Completed milestone project with verified client review.",
          totalAmount: item.amount,
          platformFee: Math.round(item.amount * 0.1),
          creatorEarnings: Math.round(item.amount * 0.9),
          status: "Completed",
          paymentStatus: "Disbursed",
          paymentTxnRef: `TRV-DEMO-REV-${100 + i}`,
        },
      });

      await prisma.marketplaceReview.create({
        data: {
          bookingId: booking.id,
          creatorId: item.creator.id,
          userId: item.reviewer.id,
          rating: item.rating,
          comment: item.comment,
        },
      });
    }
    console.log("Added 6 verified client reviews and completed showcase bookings!");
  }

  // 7. Add sample Campaign Applications so campaigns show active creator interest
  const openCampaigns = await prisma.campaign.findMany({ take: 3 });
  if (openCampaigns.length > 0 && allCreators.length >= 2) {
    for (const c of openCampaigns) {
      for (const cr of allCreators.slice(0, 2)) {
        const exists = await prisma.campaignApplication.findUnique({
          where: { campaignId_creatorId: { campaignId: c.id, creatorId: cr.id } },
        });
        if (!exists) {
          await prisma.campaignApplication.create({
            data: {
              campaignId: c.id,
              creatorId: cr.id,
              proposedPrice: Math.round(c.budget * 0.9),
              pitchMessage: `Excited to shoot ${c.title} at ${c.destination}! I have full 4K cinema gear, drone permit experience, and 3-day turnaround.`,
              status: "Shortlisted",
            },
          });
        }
      }
    }
    console.log("Added sample campaign applications!");
  }

  // 8. Add a sample Partner Application so Admin -> ID Verification has a showcase row
  const paCount = await prisma.partnerApplication.count();
  if (paCount === 0) {
    await prisma.partnerApplication.create({
      data: {
        userId: planner2.id,
        type: "planner",
        name: "Mahendra Singh (Rajputana Safaris)",
        email: "desertplanner@travago.in",
        phone: "+91 98290 55412",
        city: "Jaipur",
        state: "Rajasthan",
        languages: "Hindi, English, Rajasthani",
        operatorType: "Registered Agency",
        bio: "Licensed Rajasthan heritage and desert expedition operator with 11 years of experience hosting group & luxury itineraries.",
        profilePhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
        documentType: "GSTIN",
        documentNumber: "08AABCR4412K1Z9",
        documentImage: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
        experienceYears: 11,
        payoutDetails: "rajputana@okicici",
        status: "Approved",
        adminNote: "Verified Rajasthan Tourism license & GSTIN",
      },
    });
    console.log("Added sample verified partner application!");
  }

  console.log("Demo data enrichment completed successfully!");
}

main()
  .catch((e) => {
    console.error("Demo seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
