import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Travel Creator Marketplace data...");
  const passwordHash = await bcrypt.hash("Password123!", 10);

  // 1. Seed Business Users & Profiles
  const businessUsers = [
    {
      name: "Taj Heritage & Lake Palace Group",
      email: "brand.taj@travago.in",
      brandType: "Hotel & Resort",
      city: "Udaipur",
      state: "Rajasthan",
      website: "https://tajhotels.com",
      description: "Iconic luxury floating heritage palace and royal hospitality suites across Rajasthan and Goa.",
      logo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Zostel & Roam Destinations",
      email: "brand.zostel@travago.in",
      brandType: "Travel Agency",
      city: "Manali",
      state: "Himachal Pradesh",
      website: "https://zostel.com",
      description: "India's premier backpacking & experiential travel brand operating boutique homestays in 60+ destinations.",
      logo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Kerala Eco-Resorts Collective",
      email: "brand.kerala@travago.in",
      brandType: "Tourism Board",
      city: "Kochi",
      state: "Kerala",
      website: "https://keralatourism.org",
      description: "Promoting regenerative backwater retreats, Ayurvedic wellness sanctuaries, and heritage tea estates.",
      logo: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=200&q=80",
    },
  ];

  const createdBusinesses = [];
  for (const b of businessUsers) {
    const user = await prisma.user.upsert({
      where: { email: b.email },
      update: {},
      create: {
        name: b.name,
        email: b.email,
        passwordHash,
        role: "business",
        profilePhoto: b.logo,
      },
    });

    const bProfile = await prisma.businessProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        companyName: b.name,
        brandType: b.brandType,
        city: b.city,
        state: b.state,
        website: b.website,
        description: b.description,
        logo: b.logo,
        isVerified: true,
      },
    });
    createdBusinesses.push(bProfile);
  }

  // 2. Seed Creator Users & Profiles
  const creatorsSeed = [
    {
      name: "Kabir Sen",
      email: "kabir.drone@travago.in",
      slug: "kabir-sen-ladakh-drone",
      displayName: "Kabir Sen",
      tagline: "Cinematic 4K FPV Drone Filmmaker & Himalayan Expedition Specialist",
      bio: "High-altitude licensed DGCA drone pilot and adventure documentary creator. Over 7 years capturing mountain rallies, Ladakh passes, and extreme Himalayan landscapes for NatGeo India and luxury eco-lodges.",
      primaryCategory: "Drone Videographer",
      secondaryCategories: JSON.stringify(["Travel Filmmaker", "Landscape Photographer"]),
      skills: JSON.stringify(["4K FPV Drone", "Color Grading", "Astro-Photography", "Mountain Expeditions", "Cinematic Reels"]),
      city: "Leh",
      state: "Ladakh",
      languages: "English, Hindi, Ladakhi",
      startingPrice: 12000,
      profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      coverImage: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      instagramHandle: "kabir_dronefpv",
      instagramFollowers: 142000,
      youtubeHandle: "KabirSenFilms",
      youtubeSubscribers: 85000,
      portfolioWebsite: "https://kabirsen.media",
      ratings: 4.95,
      reviewCount: 38,
      isVerified: true,
      featured: true,
      services: [
        {
          title: "Himalayan Expedition Aerial Reel",
          description: "Full-day on-location FPV drone shoot with 4K 60fps raw footage + 1 color-graded 60s viral-ready Reel.",
          price: 18000,
          deliveryDays: 3,
          deliverables: "15 4K Raw Drone Shots + 1 Master Edited 60s Reel with licensed sound design",
        },
        {
          title: "Property & Resort Aerial Showcase",
          description: "Complete sunrise & golden-hour drone sweep of luxury resort, suites, pool, and surrounding landscape.",
          price: 24000,
          deliveryDays: 4,
          deliverables: "20 Edited Stills + 2 Instagram Reels + 1 90s Landscape Video",
        },
      ],
      portfolios: [
        {
          title: "Pangong Tso Crystal Morning",
          category: "Drone",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
          location: "Pangong Tso, Ladakh",
        },
        {
          title: "Khardung La High Pass Clouds",
          category: "Landscape",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
          location: "Leh-Ladakh",
        },
        {
          title: "Nubra Valley Sand Dunes Sunrise",
          category: "Drone",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
          location: "Hunder, Nubra Valley",
        },
      ],
    },
    {
      name: "Rhea Kapoor",
      email: "rhea.travel@travago.in",
      slug: "rhea-kapoor-luxury-resorts",
      displayName: "Rhea Kapoor",
      tagline: "Luxury Heritage Stays, Palace Walkthroughs & Aesthetic Travel UGC",
      bio: "Forbes-featured travel storyteller specializing in royal palace hotels, wellness retreats, and slow-travel storytelling across Rajasthan and South India. Partnered with 40+ hospitality brands.",
      primaryCategory: "Instagram Reel Creator",
      secondaryCategories: JSON.stringify(["Travel Influencer", "UGC Creator"]),
      skills: JSON.stringify(["Voiceover Reels", "Aesthetic Framing", "Resort Walkthroughs", "Luxury UGC", "Engagement Strategy"]),
      city: "Jaipur",
      state: "Rajasthan",
      languages: "English, Hindi, French",
      startingPrice: 15000,
      profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      coverImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80",
      instagramHandle: "rhea_wanderlust",
      instagramFollowers: 320000,
      youtubeHandle: "RheaTravels",
      youtubeSubscribers: 110000,
      portfolioWebsite: "https://rheakapoor.me",
      ratings: 5.0,
      reviewCount: 52,
      isVerified: true,
      featured: true,
      services: [
        {
          title: "Luxury Property Spotlight Reel & Carousel",
          description: "High-retention aesthetic walkthrough of suites, dining, and property architecture with organic brand tagging.",
          price: 25000,
          deliveryDays: 4,
          deliverables: "2 Polished 4K Reels + 8-Photo Carousel + Dedicated Story Highlight",
        },
        {
          title: "Experiential Travel UGC Pack",
          description: "Raw + edited vertical video clips for the brand to use across paid Meta and Google ads.",
          price: 18000,
          deliveryDays: 3,
          deliverables: "5 Clean UGC Ad Hooks + 1 Main 45s Organic Video",
        },
      ],
      portfolios: [
        {
          title: "Hawa Mahal Morning Glow",
          category: "Heritage",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80",
          location: "Jaipur, Rajasthan",
        },
        {
          title: "Amer Fort Golden Hour Steps",
          category: "Reel",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=800&q=80",
          location: "Amer, Jaipur",
        },
        {
          title: "Udaipur Lake Palace Balcony",
          category: "Resort Showcase",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80",
          location: "Udaipur, Rajasthan",
        },
      ],
    },
    {
      name: "Arjun Nair",
      email: "arjun.photo@travago.in",
      slug: "arjun-nair-backwaters",
      displayName: "Arjun Nair",
      tagline: "National Award-winning Culture, Street Food & Landscape Photographer",
      bio: "Editorial travel photographer capturing the soulful rhythm of Indian backwaters, spice plantations, and artisan traditions. Featured in Conde Nast Traveller India.",
      primaryCategory: "Travel Photographer",
      secondaryCategories: JSON.stringify(["Food & Travel Creator", "Local Content Creator"]),
      skills: JSON.stringify(["Portraiture", "Lightroom Colorist", "Food Photography", "Print Quality 60MP", "Storytelling"]),
      city: "Kochi",
      state: "Kerala",
      languages: "English, Malayalam, Hindi, Tamil",
      startingPrice: 8500,
      profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      coverImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
      instagramHandle: "arjun_nair_frames",
      instagramFollowers: 98000,
      portfolioWebsite: "https://arjunnair.in",
      ratings: 4.92,
      reviewCount: 29,
      isVerified: true,
      featured: true,
      services: [
        {
          title: "Private Traveller Photo Session",
          description: "Half-day candid and portrait photoshoot for solo travellers, couples, or families at top scenic spots.",
          price: 8500,
          deliveryDays: 2,
          deliverables: "35 Color-Graded High-Res Images + Online Delivery Gallery",
        },
        {
          title: "Commercial Homestay & Culinary Shoot",
          description: "Full coverage of boutique property interiors, host portraits, and authentic regional culinary plates.",
          price: 16000,
          deliveryDays: 3,
          deliverables: "50 Editorial High-Res Photos + Full Commercial Usage Rights",
        },
      ],
      portfolios: [
        {
          title: "Alleppey Dawn Mist Houseboat",
          category: "Landscape",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
          location: "Alleppey, Kerala",
        },
        {
          title: "Munnar Rolling Emerald Tea Valleys",
          category: "Landscape",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80",
          location: "Munnar, Kerala",
        },
        {
          title: "Fort Kochi Chinese Fishing Nets",
          category: "Culture",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=800&q=80",
          location: "Fort Kochi, Kerala",
        },
      ],
    },
    {
      name: "Ananya Roy",
      email: "ananya.goa@travago.in",
      slug: "ananya-roy-goa-creator",
      displayName: "Ananya Roy",
      tagline: "Aesthetic Coastal Cafes, Hidden Waterfalls & Bohemian Homestays",
      bio: "Goa-based UGC specialist and travel blogger documenting secret coastal trails, Latin Quarter architecture, and sustainable lifestyle spots. Master in high-converting vertical video.",
      primaryCategory: "UGC Creator",
      secondaryCategories: JSON.stringify(["Instagram Reel Creator", "Travel Blogger"]),
      skills: JSON.stringify(["GoPro 4K", "Underwater Video", "CapCut Transitions", "Trend Audio Curation", "Brand Voice"]),
      city: "Panaji",
      state: "Goa",
      languages: "English, Hindi, Bengali",
      startingPrice: 7500,
      profileImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      coverImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
      instagramHandle: "ananya_coastal",
      instagramFollowers: 185000,
      youtubeHandle: "AnanyaCoastalVlogs",
      youtubeSubscribers: 42000,
      ratings: 4.88,
      reviewCount: 34,
      isVerified: true,
      featured: true,
      services: [
        {
          title: "Boutique Cafe / Beach Club UGC Reel",
          description: "Vibrant, aesthetic vertical reel showcasing menu specialties, cocktails, decor, and sunset ambiance.",
          price: 9500,
          deliveryDays: 2,
          deliverables: "1 Trending Reel + 5 Raw Lifestyle Clips for brand reuse",
        },
      ],
      portfolios: [
        {
          title: "Fontainhas Colorful Heritage Quarter",
          category: "Reel",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
          location: "Panaji, Goa",
        },
        {
          title: "Palolem Sunset Palms & Surf",
          category: "Landscape",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
          location: "South Goa",
        },
      ],
    },
    {
      name: "Tashi Dorjee",
      email: "tashi.spiti@travago.in",
      slug: "tashi-dorjee-spiti",
      displayName: "Tashi Dorjee",
      tagline: "High-Altitude 4x4 Documentary & Monastery Culture Filmmaker",
      bio: "Born in Spiti Valley, capturing the raw spiritual essence of trans-Himalayan tribes, thousand-year-old gompas, and snow leopard habitats. Featured on BBC Travel.",
      primaryCategory: "Travel Filmmaker",
      secondaryCategories: JSON.stringify(["Drone Videographer", "Travel Photographer"]),
      skills: JSON.stringify(["4K Cinema Camera", "Gimbal Operator", "Monastery Culture", "Soundscapes", "Astro-Photography"]),
      city: "Kaza",
      state: "Himachal Pradesh",
      languages: "English, Hindi, Tibetan, Bhoti",
      startingPrice: 11000,
      profileImage: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
      coverImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
      instagramHandle: "tashi_spiti_visuals",
      instagramFollowers: 64000,
      ratings: 4.96,
      reviewCount: 22,
      isVerified: true,
      featured: false,
      services: [
        {
          title: "Spiti Monastery & Stargazing Video Feature",
          description: "Night sky astro-timelapse + daytime documentary shoot at Key or Dhankar Monastery.",
          price: 16000,
          deliveryDays: 4,
          deliverables: "1 2-Minute Cinema Short + 10 Astro 4K Stills",
        },
      ],
      portfolios: [
        {
          title: "Key Monastery on the Cliffs",
          category: "Drone",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
          location: "Spiti Valley, Himachal Pradesh",
        },
      ],
    },
    {
      name: "Vikramaditya Rathore",
      email: "vikram.photo@travago.in",
      slug: "vikram-rathore-heritage",
      displayName: "Vikramaditya Rathore",
      tagline: "Royal Architecture, Golden Hour Forts & Wildlife Safari Captures",
      bio: "Specializing in regal Indian fort architecture, desert camel caravans, and wildlife safaris in Ranthambore & Jawai Leopard country.",
      primaryCategory: "Travel Photographer",
      secondaryCategories: JSON.stringify(["Drone Videographer", "UGC Creator"]),
      skills: JSON.stringify(["Wildlife Zoom", "Golden Hour Light", "Architecture", "Luxury Retouching"]),
      city: "Udaipur",
      state: "Rajasthan",
      languages: "English, Hindi, Marwari",
      startingPrice: 10000,
      profileImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
      coverImage: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
      instagramHandle: "vikram_royal_india",
      instagramFollowers: 210000,
      ratings: 4.9,
      reviewCount: 45,
      isVerified: true,
      featured: false,
      services: [
        {
          title: "Royal Fort Golden Hour Photography",
          description: "Shoot at City Palace, Kumbhalgarh or Chittorgarh with expert architectural lighting.",
          price: 14000,
          deliveryDays: 2,
          deliverables: "40 Master Edited Images + Raw Files",
        },
      ],
      portfolios: [
        {
          title: "Lake Pichola Sunset Silhouette",
          category: "Landscape",
          mediaType: "image",
          mediaUrl: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80",
          location: "Udaipur, Rajasthan",
        },
      ],
    },
  ];

  const createdCreators = [];
  for (const c of creatorsSeed) {
    const user = await prisma.user.upsert({
      where: { email: c.email },
      update: {},
      create: {
        name: c.name,
        email: c.email,
        passwordHash,
        role: "creator",
        profilePhoto: c.profileImage,
      },
    });

    const creator = await prisma.creatorProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        slug: c.slug,
        displayName: c.displayName,
        tagline: c.tagline,
        bio: c.bio,
        primaryCategory: c.primaryCategory,
        secondaryCategories: c.secondaryCategories,
        skills: c.skills,
        city: c.city,
        state: c.state,
        languages: c.languages,
        startingPrice: c.startingPrice,
        profileImage: c.profileImage,
        coverImage: c.coverImage,
        instagramHandle: c.instagramHandle,
        instagramFollowers: c.instagramFollowers,
        youtubeHandle: c.youtubeHandle,
        youtubeSubscribers: c.youtubeSubscribers,
        portfolioWebsite: c.portfolioWebsite,
        ratings: c.ratings,
        reviewCount: c.reviewCount,
        isVerified: c.isVerified,
        featured: c.featured,
        status: "Approved",
      },
    });

    // Add Services
    for (const s of c.services) {
      await prisma.creatorService.create({
        data: {
          creatorId: creator.id,
          title: s.title,
          description: s.description,
          price: s.price,
          deliveryDays: s.deliveryDays,
          deliverables: s.deliverables,
        },
      });
    }

    // Add Portfolios
    for (const p of c.portfolios) {
      await prisma.creatorPortfolioItem.create({
        data: {
          creatorId: creator.id,
          title: p.title,
          category: p.category,
          mediaType: p.mediaType,
          mediaUrl: p.mediaUrl,
          location: p.location,
        },
      });
    }

    createdCreators.push(creator);
  }

  // 3. Seed Promotional Campaigns & Sponsored Trips
  const tajBrand = createdBusinesses[0];
  const zostelBrand = createdBusinesses[1];
  const keralaBrand = createdBusinesses[2];

  const campaigns = [
    {
      businessId: tajBrand.id,
      title: "Royal Heritage Monsoon Walkthrough & Palace Suites",
      destination: "Udaipur",
      state: "Rajasthan",
      description: "We are seeking top-tier travel creators and drone filmmakers to document our private royal suites, Lake Pichola boat arrival, and rooftop heritage dining during golden hour.",
      categoryRequired: "Instagram Reel Creator",
      budget: 45000,
      travelStartDate: "2026-12-05",
      travelEndDate: "2026-12-08",
      deliverables: "2 High-Performing 4K Instagram Reels + 15 High-Res Feed Photos + 1 Story Series",
      creatorsRequired: 2,
      deadline: "2026-11-30",
      status: "Open",
      isSponsoredTrip: true,
      isBarter: false,
      accommodationDetails: "3 Nights in Lake-View Royal Suite with all gourmet meals & airport luxury transfer covered",
      mealsIncluded: true,
      travelCovered: true,
    },
    {
      businessId: zostelBrand.id,
      title: "Spiti Valley High-Altitude Winter Expedition Film",
      destination: "Kaza & Tabo",
      state: "Himachal Pradesh",
      description: "Join an all-inclusive 6-day expedition across snowy Kunzum Pass, Key Gompa, and local Spitian homestays. Looking for an adventurous filmmaker to craft a cinematic YouTube feature and reels.",
      categoryRequired: "Travel Filmmaker",
      budget: 60000,
      travelStartDate: "2026-12-15",
      travelEndDate: "2026-12-21",
      deliverables: "1 3-Minute 4K YouTube Feature Video + 3 Short-Form Reels + Raw Drone B-Roll",
      creatorsRequired: 1,
      deadline: "2026-12-01",
      status: "Open",
      isSponsoredTrip: true,
      isBarter: false,
      accommodationDetails: "6 Nights Heated Mountain Homestay + Dedicated 4x4 Innova with Expedition Captain",
      mealsIncluded: true,
      travelCovered: true,
    },
    {
      businessId: keralaBrand.id,
      title: "Kerala Backwater Slow Living & Eco-Retreat Feature",
      destination: "Alleppey & Kumarakom",
      state: "Kerala",
      description: "Looking for a soulful photographer and lifestyle creator to showcase morning canoe trails, organic spice culinary sessions, and Ayurvedic wellness rituals.",
      categoryRequired: "Travel Photographer",
      budget: 35000,
      travelStartDate: "2026-12-10",
      travelEndDate: "2026-12-13",
      deliverables: "30 Editorial Photos + 2 Vertical Reels with Ambient Soundscapes",
      creatorsRequired: 1,
      deadline: "2026-11-28",
      status: "Open",
      isSponsoredTrip: true,
      isBarter: false,
      accommodationDetails: "3 Nights Luxury Solar-Powered Houseboat & Ayurvedic Garden Villa",
      mealsIncluded: true,
      travelCovered: true,
    },
    {
      businessId: tajBrand.id,
      title: "Goa Coastal Villa Weekend Barter Collaboration",
      destination: "North Goa",
      state: "Goa",
      description: "Exclusively for lifestyle & travel influencers with 100k+ followers. Enjoy a complimentary 2-night stay at our heritage Portuguese private pool villa in exchange for social coverage.",
      categoryRequired: "UGC Creator",
      budget: 0,
      travelStartDate: "2026-12-20",
      travelEndDate: "2026-12-22",
      deliverables: "2 Instagram Reels + 5 Story Frames with Location Tag",
      creatorsRequired: 2,
      deadline: "2026-12-10",
      status: "Open",
      isSponsoredTrip: true,
      isBarter: true,
      accommodationDetails: "2 Nights Private Pool Villa stay for 2 guests with complimentary breakfast",
      mealsIncluded: true,
      travelCovered: false,
    },
  ];

  for (const camp of campaigns) {
    await prisma.campaign.create({
      data: camp,
    });
  }

  console.log("Seeded 3 Businesses, 6 Creators with Services & Portfolios, and 4 Campaigns/Sponsored Trips successfully!");
}

main()
  .catch((e) => {
    console.error("Error seeding creators:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
