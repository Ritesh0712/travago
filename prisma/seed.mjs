import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Travago India database...");

  const passwordHash = await bcrypt.hash("Password123!", 10);

  // 1. Admin User (only signs in via /secure-portal/admin-login)
  const admin = await prisma.user.upsert({
    where: { email: "admin@travago.in" },
    update: {},
    create: {
      name: "Vikram Mehta",
      email: "admin@travago.in",
      passwordHash,
      role: "admin",
      profilePhoto: "/images/avatar-default.svg",
    },
  });

  // 2. Indian Traveller Users
  const traveller = await prisma.user.upsert({
    where: { email: "traveller@travago.in" },
    update: {},
    create: {
      name: "Rohan Verma",
      email: "traveller@travago.in",
      passwordHash,
      role: "traveller",
      profilePhoto: "/images/avatar-default.svg",
    },
  });

  const traveller2 = await prisma.user.upsert({
    where: { email: "ananya@travago.in" },
    update: {},
    create: {
      name: "Ananya Iyer",
      email: "ananya@travago.in",
      passwordHash,
      role: "traveller",
      profilePhoto: "/images/avatar-default.svg",
    },
  });

  // 3. Indian-priced Affiliate Products (INR ₹)
  await prisma.affiliateProduct.deleteMany({});
  await prisma.affiliateProduct.createMany({
    data: [
      {
        name: "Safari Quest 45L Cabin Travel Backpack",
        description:
          "Cabin-friendly water-resistant backpack built for Indian rail journeys, hill treks, and domestic flights with padded laptop sleeve.",
        image:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        price: 2999,
        affiliateLink: "https://www.amazon.in/s?k=45L+cabin+travel+backpack",
        category: "Bags",
      },
      {
        name: "Wildcraft TrailGrip Waterproof Trek Shoes",
        description:
          "High-traction Vibram-style sole designed for Himalayan trails, monsoon Western Ghats, and fort walks.",
        image:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        price: 3499,
        affiliateLink: "https://www.amazon.in/s?k=waterproof+trekking+shoes+india",
        category: "Shoes",
      },
      {
        name: "Portronics 20000mAh PD Fast Power Bank",
        description:
          "22.5W dual USB-C & USB-A fast charging essential for overnight trains, Ladakh road trips, and continuous navigation.",
        image:
          "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
        price: 1699,
        affiliateLink: "https://www.amazon.in/s?k=20000mah+fast+charging+power+bank",
        category: "Electronics",
      },
      {
        name: "Boat Nirvana ANC Foldable Travel Headphones",
        description:
          "Active noise cancellation with 40-hour playback for peaceful flights, Shatabdi express rides, and bus journeys.",
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        price: 4499,
        affiliateLink: "https://www.amazon.in/s?k=anc+foldable+headphones+india",
        category: "Electronics",
      },
      {
        name: "Assembly 6-Piece Compression Packing Cubes",
        description:
          "Lightweight ripstop travel organizers keeping cottons, woolens, and chargers neatly sorted in your carry-on.",
        image:
          "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
        price: 1199,
        affiliateLink: "https://www.amazon.in/s?k=compression+packing+cubes+india",
        category: "Bags",
      },
      {
        name: "Milton Thermosteel 1000ml Insulated Flask",
        description:
          "24-hour hot & cold stainless steel bottle ideal for mountain drives, temple towns, and long train routes.",
        image:
          "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
        price: 899,
        affiliateLink: "https://www.amazon.in/s?k=insulated+steel+travel+flask+1000ml",
        category: "Accessories",
      },
    ],
  });

  // 6. Demo Trip Planner & Multi-Day Trip Packages
  const planner = await prisma.user.upsert({
    where: { email: "planner@travago.in" },
    update: {},
    create: {
      name: "Rahul Bisht",
      email: "planner@travago.in",
      passwordHash,
      role: "planner",
      profilePhoto:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    },
  });

  await prisma.tripBooking.deleteMany({});
  await prisma.tripPackage.deleteMany({});

  const rishikeshKedarnathItinerary = [
    {
      day: 1,
      title: "Rishikesh to Guptkashi via Devprayag Sangam",
      description:
        "Morning pickup from Rishikesh Tapovan. Drive along the Alaknanda riverfront with a spiritual halt at Devprayag Sangam (confluence of Bhagirathi & Alaknanda) and Dhari Devi Temple before reaching Guptkashi by evening.",
      stay: "Himalayan Boutique Camp, Guptkashi",
      meals: "Lunch & Evening Pahadi Dinner",
      photo:
        "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 2,
      title: "Guptkashi to Gaurikund & 16 km Kedarnath Trek",
      description:
        "Early 5:00 AM transfer to Sonprayag and local shuttle to Gaurikund hot springs. Guided scenic trek via Jungle Chatti, Bheembali, and Lincholi with hot herbal tea stops to reach Kedarnath Base Camp before sunset aarti.",
      stay: "Heated Cottage Stay near Kedarnath Temple",
      meals: "Early Breakfast & Dinner",
      photo:
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 3,
      title: "Morning Kedarnath Darshan, Bhairavnath Hike & Descent to Sonprayag",
      description:
        "Attend serene 4:30 AM Abhishek Darshan at Shri Kedarnath Ji followed by a short hike to Bhairavnath Shrine overlooking snow peaks. After breakfast, descend comfortably back to Gaurikund and check into Sonprayag.",
      stay: "Mandakini Riverside Lodge, Sonprayag",
      meals: "Breakfast & Dinner",
      photo:
        "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 4,
      title: "Sonprayag to Chopta Meadows & Tungnath Chandrashila Viewpoint",
      description:
        "Scenic drive through alpine oak forests to Chopta (Mini Switzerland of Uttarakhand). Optional soft trek up to Tungnath Temple (world's highest Shiva shrine) with panoramic Chaukhamba sunset views.",
      stay: "Deodar Eco Cabins, Chopta",
      meals: "Breakfast & Bonfire Dinner",
      photo:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 5,
      title: "Chopta to Rishikesh Ganga Aarti & Drop-off",
      description:
        "Morning mountain breakfast, leisurely drive via Rudraprayag and Srinagar back to Rishikesh by 4:30 PM. Conclude the 5-day yatra with Triveni Ghat Evening Ganga Aarti and drop-off at Rishikesh ISBT / Haridwar Railway Station.",
      stay: "Trip Concludes in Rishikesh",
      meals: "Breakfast",
      photo:
        "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const manaliSpitiItinerary = [
    {
      day: 1,
      title: "Manali to Kaza via Atal Tunnel & Kunzum Pass",
      description:
        "Cross Rohtang's Atal Tunnel into Lahaul valley and ascend Kunzum La (4,551m) to enter stark Spiti cold desert.",
      stay: "Spiti Heritage Homestay, Kaza",
      meals: "Dinner",
      photo:
        "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 2,
      title: "Key Monastery, Kibber Village & Chicham Bridge",
      description:
        "Explore 1,000-year-old Key Gompa overlooking the Spiti river and walk across Asia's highest suspension bridge at Chicham.",
      stay: "Spiti Heritage Homestay, Kaza",
      meals: "Breakfast & Dinner",
      photo:
        "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 3,
      title: "Hikkim World's Highest Post Office, Komik & Langza",
      description:
        "Mail postcards from Hikkim (4,440m), visit Komik monastery, and hunt for marine fossils beneath the golden Buddha statue at Langza.",
      stay: "Langza Mud-House Stay",
      meals: "Breakfast & Dinner",
      photo:
        "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 4,
      title: "Pin Valley National Park & Tabo Caves",
      description:
        "Spot Himalayan ibex near Mudh village in Pin Valley before admiring 10th-century murals inside Tabo Monastery.",
      stay: "Tabo Monastery Guesthouse",
      meals: "Breakfast & Dinner",
      photo:
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 5,
      title: "Dhankar Cliff Monastery to Kalpa Apple Orchards",
      description:
        "Hike to Dhankar Lake and drive along Hindustan-Tibet highway into Kinnaur's Kalpa overlooking Kinner Kailash peaks.",
      stay: "Kalpa Cedar Retreat",
      meals: "Breakfast & Dinner",
      photo:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 6,
      title: "Kalpa to Shimla Heritage Drop-off",
      description:
        "Descend through Sutlej gorges to Shimla Mall Road / Kalka connector for evening departure.",
      stay: "Trip Concludes in Shimla",
      meals: "Breakfast",
      photo:
        "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const meghalayaItinerary = [
    {
      day: 1,
      title: "Guwahati Airport to Umiam Lake & Shillong Police Bazaar",
      description:
        "Pickup from Guwahati, sunset stop at turquoise Umiam Lake, and evening Khasi cafe walk in Shillong.",
      stay: "Pinewood Heritage Inn, Shillong",
      meals: "Dinner",
      photo:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 2,
      title: "Laitlum Canyons & Sohra (Cherrapunji) Nohkalikai Falls",
      description:
        "Drive through cloud-swept valleys to Laitlum Grand Canyon, Mawsmai limestone caves, and Nohkalikai plunge waterfall.",
      stay: "Cloudridge Resort, Cherrapunji",
      meals: "Breakfast & Dinner",
      photo:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 3,
      title: "Nongriat Double Decker Living Root Bridge Trek",
      description:
        "3,500-step guided rainforest hike to Tyrna & Nongriat living root bridges and turquoise Rainbow Falls.",
      stay: "Cloudridge Resort, Cherrapunji",
      meals: "Breakfast & Dinner",
      photo:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    },
    {
      day: 4,
      title: "Dawki Umngot Crystal River, Mawlynnong & Guwahati Drop",
      description:
        "Country boat ride on transparent Umngot waters, stroll Asia's cleanest village Mawlynnong, and return drop to Guwahati.",
      stay: "Trip Concludes in Guwahati",
      meals: "Breakfast",
      photo:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const kedarnathTrip = await prisma.tripPackage.create({
    data: {
      plannerId: planner.id,
      title: "Rishikesh to Kedarnath 5-Day Sacred Himalayan Yatra",
      originCity: "Rishikesh",
      destination: "Kedarnath & Chopta",
      state: "Uttarakhand",
      durationDays: 5,
      price: 14999,
      maxGroupSize: 12,
      languages: "Hindi, English, Garhwali",
      pickupPoint: "Tapovan / Rishikesh ISBT at 6:30 AM",
      coverImage:
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
      galleryImages: JSON.stringify([
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
      ]),
      summary:
        "Complete 5-day guided pilgrimage and Himalayan trek from Rishikesh to Shri Kedarnath Dham with Chopta-Tungnath extension, verified mountain stays, vegetarian sattvic meals, and Tempo Traveller transfers.",
      inclusions:
        "4 nights mountain stays, Daily Breakfast & Dinner, AC Tempo Traveller Rishikesh-to-Rishikesh, Certified Trek Captain, Yatra Registration & First-Aid Oxygen kit",
      exclusions:
        "Helicopter tickets / Pony or Palki charges, Personal lunches & mineral water, Monument camera fees",
      itinerary: JSON.stringify(rishikeshKedarnathItinerary),
      status: "Approved",
      adminNote:
        "Verified all 5 day stays, Kedarnath trek safety protocol, and clear photos. Approved for live catalog.",
    },
  });

  await prisma.tripPackage.create({
    data: {
      plannerId: planner.id,
      title: "Manali to Spiti Valley 6-Day High-Altitude Circuit",
      originCity: "Manali",
      destination: "Kaza, Langza & Tabo",
      state: "Himachal Pradesh",
      durationDays: 6,
      price: 21500,
      maxGroupSize: 10,
      languages: "Hindi, English",
      pickupPoint: "Manali Private Volvo Stand at 7:00 AM",
      coverImage:
        "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      galleryImages: JSON.stringify([
        "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
      ]),
      summary:
        "Small-group 4x4 Innova expedition across Kunzum Pass, Key Monastery, Hikkim high-altitude post office, Pin Valley, and Kalpa apple orchards ending in Shimla.",
      inclusions:
        "5 nights heated homestays, Breakfast & Dinner, Innova Crysta 4x4 with mountain driver, Inner Line permits",
      exclusions:
        "Lunch during transit, Monastery donations, Personal woollen gear",
      itinerary: JSON.stringify(manaliSpitiItinerary),
      status: "Approved",
      adminNote: "Approved with winter oxygen backup verified.",
    },
  });

  await prisma.tripPackage.create({
    data: {
      plannerId: planner.id,
      title: "Guwahati to Shillong & Cherrapunji 4-Day Root Bridge Escape",
      originCity: "Guwahati",
      destination: "Shillong, Sohra & Dawki",
      state: "Meghalaya",
      durationDays: 4,
      price: 12499,
      maxGroupSize: 14,
      languages: "English, Hindi, Khasi",
      pickupPoint: "Guwahati Airport (GAU) / Railway Station at 9:00 AM",
      coverImage:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      galleryImages: JSON.stringify([
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
      ]),
      summary:
        "Rainforest waterfalls, Nongriat double-decker living root bridge trek, Dawki crystal river boating, and Mawlynnong village trail.",
      inclusions:
        "3 nights boutique resorts, Daily Breakfast & Dinner, Private AC SUV, Local Khasi Trek Leader, Dawki Boat Ride",
      exclusions:
        "Flight/Train tickets to Guwahati, Afternoon snacks, Entry camera tickets",
      itinerary: JSON.stringify(meghalayaItinerary),
      status: "Pending Review",
      adminNote: null,
    },
  });

  // Seed one confirmed TripBooking for Rohan Verma so Dashboard shows live trip itinerary booking
  await prisma.tripBooking.create({
    data: {
      userId: traveller.id,
      tripId: kedarnathTrip.id,
      startDate: "2025-11-28",
      guests: 2,
      totalAmount: kedarnathTrip.price * 2,
      travelerPhone: "+91 98110 45210",
      notes: "Prefer ground-floor room in Guptkashi for parents.",
      status: "Confirmed",
      paymentStatus: "Paid",
      paymentMethod: "UPI",
      paymentTxnRef: "TRVGO-TRIP-202511-8821",
    },
  });

  // 7. 5 Default Home Page Hero Slides (Admin Configurable)
  await prisma.heroSlide.deleteMany({});
  await prisma.heroSlide.createMany({
    data: [
      {
        title: "Sacred Himalayan Yatras & Kedarnath Trails",
        subtitle:
          "Experience divine morning aartis, high-altitude alpine stays, and verified mountain captains starting from Rishikesh Tapovan.",
        badge: "Uttarakhand • 5-Day Packages",
        image:
          "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1600&q=80",
        ctaText: "View Kedarnath Trips",
        ctaLink: "/trips",
        sortOrder: 1,
        isActive: true,
      },
      {
        title: "Palaces, Forts & Desert Safaris in Rajasthan",
        subtitle:
          "Walk through Amber Fort, Jaisalmer sand dunes, and colorful Johari bazaars with local historian guides.",
        badge: "Rajasthan • Verified Travel Creators",
        image:
          "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80",
        ctaText: "Rajasthan Guides",
        ctaLink: "/creators?state=Rajasthan",
        sortOrder: 2,
        isActive: true,
      },
      {
        title: "Munnar Tea Hills & Alleppey Houseboats",
        subtitle:
          "Glide through peaceful Vembanad backwaters and taste authentic Malabar cuisine with native Malayalam guides.",
        badge: "God's Own Country • Kerala",
        image:
          "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
        ctaText: "Discover Kerala",
        ctaLink: "/creators?state=Kerala",
        sortOrder: 3,
        isActive: true,
      },
      {
        title: "Spiti Valley & Ladakh High-Pass Expeditions",
        subtitle:
          "High-altitude 4x4 road trips across Kaza, Key Monastery, Pangong Tso, and the world's highest post office at Hikkim.",
        badge: "Himachal & Ladakh • Multi-Day Circuits",
        image:
          "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=80",
        ctaText: "View Spiti Expeditions",
        ctaLink: "/trips",
        sortOrder: 4,
        isActive: true,
      },
      {
        title: "Subah-e-Banaras & Ancient Kashi Spiritual Walks",
        subtitle:
          "Witness ethereal Dashashwamedh Ganga Aarti, silk weavers of Chowk, and sunrise boat rides along sacred ghats.",
        badge: "Uttar Pradesh • Spiritual Walks",
        image:
          "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1600&q=80",
        ctaText: "Find Varanasi Guides",
        ctaLink: "/creators?city=Varanasi",
        sortOrder: 5,
        isActive: true,
      },
    ],
  });

  console.log("Travago India Seed Complete!");
  console.log("Public Traveller/Creator/Planner Demo Accounts (Password: Password123!):", {
    traveller: traveller.email,
    planner: planner.email,
  });
  console.log("Private Admin Account seeded (sign in only via /secure-portal/admin-login):", {
    admin: admin.email,
  });
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
