import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  Compass,
  FileCheck,
  Globe2,
  Instagram,
  Languages,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  Video,
  Wallet,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { parseTripItinerary } from "@/lib/trips";
import {
  INDIA_TRAVEL_FACTS,
  INDIAN_LANGUAGES_LIST,
  INDIAN_STATES_DIRECTORY,
} from "@/lib/india-data";
import { CreatorCard, CreatorCardData } from "@/components/CreatorCard";
import { StarRatingDisplay } from "@/components/StarRating";
import { TripadvisorHeroSearch } from "@/components/TripadvisorHeroSearch";
import { HomeHeroSlider } from "@/components/HomeHeroSlider";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [
    heroSlides,
    rawCreators,
    allCreatorsCount,
    featuredCampaigns,
    featuredProducts,
    approvedTrips,
    recentReviews,
  ] = await Promise.all([
    prisma.heroSlide.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.creatorProfile.findMany({
      take: 4,
      include: {
        services: { take: 1 },
        portfolios: { take: 3 },
      },
      orderBy: [{ ratings: "desc" }, { createdAt: "desc" }],
    }),
    prisma.creatorProfile.findMany({
      select: { state: true, startingPrice: true },
    }),
    prisma.campaign.findMany({
      take: 3,
      where: { status: "Open" },
      include: {
        business: {
          select: {
            companyName: true,
            brandType: true,
            logo: true,
            city: true,
            state: true,
            isVerified: true,
          },
        },
        _count: { select: { applications: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.affiliateProduct.findMany({
      take: 3,
      orderBy: { createdAt: "desc" },
    }),
    prisma.tripPackage.findMany({
      where: { status: "Approved" },
      take: 3,
      include: {
        planner: { select: { name: true, profilePhoto: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.marketplaceReview.findMany({
      take: 3,
      include: {
        user: { select: { name: true, profilePhoto: true } },
        creator: { select: { displayName: true, city: true, primaryCategory: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const featuredCreators: CreatorCardData[] = rawCreators.map((c) => ({
    id: c.id,
    slug: c.slug,
    displayName: c.displayName,
    tagline: c.tagline,
    bio: c.bio,
    primaryCategory: c.primaryCategory,
    city: c.city,
    state: c.state,
    startingPrice: c.startingPrice,
    profileImage: c.profileImage,
    coverImage: c.coverImage,
    instagramHandle: c.instagramHandle,
    instagramFollowers: c.instagramFollowers,
    youtubeHandle: c.youtubeHandle,
    youtubeSubscribers: c.youtubeSubscribers,
    ratings: c.ratings,
    reviewCount: c.reviewCount,
    isVerified: c.isVerified,
    featured: c.featured,
    portfolios: c.portfolios.map((p) => ({
      id: p.id,
      mediaUrl: p.mediaUrl,
      title: p.title,
      category: p.category,
    })),
    services: c.services.map((s) => ({
      id: s.id,
      title: s.title,
      price: s.price,
    })),
  }));

  const stateCreatorCounts = allCreatorsCount.reduce<Record<string, number>>(
    (acc, item) => {
      acc[item.state] = (acc[item.state] || 0) + 1;
      return acc;
    },
    {}
  );

  return (
    <div className="bg-white text-neutral-900">
      {/* 1. HERO SLIDER SECTION (Clean, Compact on PC, Responsive on Mobile) */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-2 sm:pt-4">
        <HomeHeroSlider initialSlides={heroSlides} />
      </section>

      {/* 2. TRIPADVISOR OMNI SEARCH & QUICK PILLS (Clean & Centered) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 animate-fade-in-up">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/30 text-[#006B43] text-xs font-extrabold uppercase tracking-wider shadow-2xs">
            <Camera className="w-3.5 h-3.5 text-[#00AA6C]" />
            Travel Creator Marketplace &bull; 36 Indian States &amp; UTs
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight font-display">
            Where to next in <span className="text-gradient-emerald">India?</span>
          </h1>
          <p className="text-xs sm:text-base text-neutral-600 leading-relaxed">
            Hire elite travel photographers, videographers &amp; reel creators, book multi-day yatra circuits, and explore brand campaigns.
          </p>
        </div>

        <TripadvisorHeroSearch />

        {/* Unified Quick-Access Navigation Cards for Trips, Creators & Shop */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-4xl mx-auto pt-2">
          <Link
            href="/trips"
            className="group bg-white hover:bg-[#EAFBF4]/70 border border-neutral-200/90 hover:border-[#00AA6C]/40 rounded-2xl p-4 card-interactive flex items-center gap-3.5 shadow-2xs"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 group-hover:bg-[#00AA6C] text-[#006B43] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-2xs shrink-0 group-hover:scale-105">
              <Calendar className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm text-neutral-900 group-hover:text-[#004F32] transition-colors">
                  Trips &amp; Yatras
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  {approvedTrips.length} Tours
                </span>
              </div>
              <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                Kedarnath, Spiti, Kerala circuits
              </p>
            </div>
          </Link>

          <Link
            href="/creators"
            className="group bg-white hover:bg-[#EAFBF4]/70 border border-neutral-200/90 hover:border-[#00AA6C]/40 rounded-2xl p-4 card-interactive flex items-center gap-3.5 shadow-2xs"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 group-hover:bg-[#00AA6C] text-[#006B43] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-2xs shrink-0 group-hover:scale-105">
              <Camera className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm text-neutral-900 group-hover:text-[#004F32] transition-colors">
                  Travel Creators
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  {allCreatorsCount.length} Verified
                </span>
              </div>
              <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                Photographers, reels &amp; drone videographers
              </p>
            </div>
          </Link>

          <Link
            href="/shop"
            className="group bg-white hover:bg-[#EAFBF4]/70 border border-neutral-200/90 hover:border-[#00AA6C]/40 rounded-2xl p-4 card-interactive flex items-center gap-3.5 shadow-2xs"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 group-hover:bg-[#00AA6C] text-[#006B43] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-2xs shrink-0 group-hover:scale-105">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm text-neutral-900 group-hover:text-[#004F32] transition-colors">
                  Travel Shop
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Gear
                </span>
              </div>
              <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                Field-tested trekking essentials
              </p>
            </div>
          </Link>
        </div>

        {/* 4 Clean Value Badges */}
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {[
            { value: "36", label: "States & UTs Covered", color: "from-emerald-50 to-teal-50 text-emerald-900 border-emerald-200/60" },
            { value: "100%", label: "Verified Portfolios", color: "from-blue-50 to-indigo-50 text-indigo-900 border-indigo-200/60" },
            { value: "Escrow", label: "Travago Pay Protection", color: "from-purple-50 to-violet-50 text-purple-900 border-purple-200/60" },
            { value: "10%", label: "Fair Platform Fee", color: "from-amber-50 to-orange-50 text-amber-900 border-amber-200/60" },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`bg-gradient-to-b ${stat.color} rounded-2xl px-4 py-3 text-center border shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm`}
            >
              <p className="text-base sm:text-lg font-extrabold tracking-tight">
                {stat.value}
              </p>
              <p className="text-[11px] font-semibold opacity-75 mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MULTI-DAY TRIPS & YATRAS (Admin-Approved Itineraries) */}
      {approvedTrips.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-neutral-100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#006B43] mb-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" />
                Admin Verified Multi-Day Itineraries
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                Curated Multi-Day Trips &amp; Yatras
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Complete routes with daily photos, stays, meals, and transport
                inspected by our moderation team.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 self-start sm:self-auto">
              <Link
                href="/trips"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                Explore all trips
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {approvedTrips.map((trip) => {
              const days = parseTripItinerary(trip.itinerary);
              return (
                <Link
                  key={trip.id}
                  href={`/trips/${trip.id}`}
                  className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden card-interactive flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="relative h-44 sm:h-52 overflow-hidden bg-neutral-100">
                      <img
                        src={trip.coverImage}
                        alt={trip.title}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-white text-[11px] sm:text-xs font-extrabold inline-flex items-center gap-1.5 border border-white/10 shadow-xs">
                        <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#34E0A1]" />
                        {trip.durationDays} Days
                      </span>
                      <span className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-3 py-1 rounded-full bg-[#34E0A1] text-black text-[11px] sm:text-xs font-black shadow-xs">
                        {trip.state}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 space-y-2.5">
                      <p className="text-[11px] sm:text-xs font-extrabold text-[#00AA6C] uppercase tracking-wider flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {trip.originCity} &rarr; {trip.destination}
                      </p>
                      <h3 className="text-base sm:text-lg font-extrabold text-neutral-900 group-hover:text-[#00AA6C] transition-colors line-clamp-2">
                        {trip.title}
                      </h3>
                      <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                        {trip.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {days.slice(0, 5).map((d) => (
                          <span
                            key={d.day}
                            className="px-2.5 py-0.5 rounded-full bg-[#F2F1EC] group-hover:bg-[#EAFBF4] text-[10px] font-bold text-neutral-700 transition-colors"
                          >
                            Day {d.day}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-t border-neutral-100 flex items-center justify-between bg-neutral-50/70 group-hover:bg-white transition-colors">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={trip.planner.profilePhoto || "/images/avatar-default.svg"}
                        alt={trip.planner.name}
                        className="w-6 h-6 rounded-full object-cover border border-neutral-200 shrink-0"
                      />
                      <p className="text-xs text-neutral-700 font-bold truncate">
                        By {trip.planner.name}
                      </p>
                    </div>
                    <span className="px-4 py-1.5 rounded-full bg-neutral-900 group-hover:bg-[#00AA6C] text-white text-xs font-extrabold transition-all duration-300 whitespace-nowrap btn-shimmer group-hover:translate-x-0.5">
                      View Plan &rarr;
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. FEATURED TRAVEL CREATORS MARKETPLACE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-neutral-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#006B43] mb-1">
              <Camera className="w-3.5 h-3.5 text-[#00AA6C]" />
              Verified Portfolio Specialists
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
              Featured Travel Creators &amp; Photographers
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
              Hire vetted photographers, 4K drone videographers, and Instagram reel creators for personal trips and brand shoots.
            </p>
          </div>
          <Link
            href="/creators"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Explore all {allCreatorsCount.length} creators
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {featuredCreators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      </section>

      {/* 5. BRAND CAMPAIGNS & SPONSORED TRIPS SPOTLIGHT */}
      {featuredCampaigns.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-neutral-100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#006B43] mb-1">
                <Briefcase className="w-3.5 h-3.5 text-[#00AA6C]" />
                Brand Collaborations &amp; Stays
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight">
                Active Brand Campaigns &amp; Sponsored Trips
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Hotels, resorts, and tourism boards hiring creators with paid compensation and complimentary stays.
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <Link
                href="/sponsored-trips"
                className="px-4 py-2 rounded-full border border-neutral-300 hover:border-black text-xs font-bold transition-colors"
              >
                Sponsored Trips
              </Link>
              <Link
                href="/campaigns"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-black hover:bg-neutral-800 text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                Browse All Campaigns
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCampaigns.map((camp) => (
              <div
                key={camp.id}
                className="bg-white rounded-3xl border border-neutral-200/90 p-6 card-interactive flex flex-col justify-between space-y-4 shadow-xs"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#EAFBF4] text-[#006B43] text-xs font-extrabold border border-emerald-200/50">
                      {camp.categoryRequired}
                    </span>
                    {camp.isSponsoredTrip && (
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200/60 text-[10px] font-extrabold uppercase tracking-wider">
                        Sponsored Stay
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-neutral-900 group-hover:text-[#00AA6C] transition-colors line-clamp-2">
                    {camp.title}
                  </h3>

                  <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                    {camp.description}
                  </p>

                  <div className="p-3.5 rounded-2xl bg-[#F9F9F7] border border-neutral-100 text-xs space-y-1.5">
                    <p className="text-neutral-500 font-medium">
                      Location: <strong className="text-neutral-900 font-bold">{camp.destination}, {camp.state}</strong>
                    </p>
                    <p className="text-neutral-500 font-medium">
                      Deliverables: <strong className="text-neutral-900 font-bold">{camp.deliverables}</strong>
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold block">
                      Budget / Fee
                    </span>
                    <p className="text-lg font-extrabold text-[#00AA6C]">
                      ₹{camp.budget.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <Link
                    href={`/campaigns/${camp.id}`}
                    className="px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-[#00AA6C] text-white text-xs font-extrabold transition-all duration-300 btn-shimmer hover:translate-x-0.5 shadow-2xs"
                  >
                    Pitch Proposal &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. ICONIC STATES & CIRCUITS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-t border-neutral-100">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#006B43]">
              Discover India
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mt-0.5">
              Explore Indian States &amp; Circuits
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
              Select a state to find verified creators, seasonal weather, and top
              circuits.
            </p>
          </div>
          <Link
            href="/creators"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-300 hover:border-black text-xs sm:text-sm font-bold text-black transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            All Destinations
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Responsive Photo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
          {INDIAN_STATES_DIRECTORY.map((item) => {
            const count = stateCreatorCounts[item.state] || 0;
            return (
              <Link
                key={item.state}
                href={`/creators?state=${encodeURIComponent(item.state)}`}
                className="group bg-white rounded-xl sm:rounded-2xl border border-neutral-200 overflow-hidden hover:border-neutral-400 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-neutral-100 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.state}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 rounded-full bg-white/95 text-black text-[10px] sm:text-[11px] font-bold">
                      {item.region}
                    </span>
                    <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 flex items-end justify-between text-white">
                      <h3 className="text-sm sm:text-lg font-extrabold leading-tight">
                        {item.state}
                      </h3>
                      <span className="text-[10px] sm:text-xs font-bold text-[#34E0A1] shrink-0">
                        {count} {count === 1 ? "Creator" : "Creators"}
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-4 space-y-0.5 sm:space-y-1">
                    <p className="text-[11px] sm:text-xs font-bold text-black truncate">
                      {item.hubs}
                    </p>
                    <p className="text-[10px] sm:text-xs text-neutral-600 line-clamp-1 sm:line-clamp-2 min-h-0 sm:min-h-[2rem]">
                      {item.highlight}
                    </p>
                  </div>
                </div>

                <div className="px-2.5 py-2 sm:px-4 sm:py-2.5 border-t border-neutral-100 flex items-center justify-between text-[10px] sm:text-xs">
                  <span className="text-neutral-500 truncate">
                    Best: <strong className="text-black">{item.bestSeason}</strong>
                  </span>
                  <span className="font-bold text-[#006B43] group-hover:underline shrink-0 ml-1">
                    View &rarr;
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. REGIONAL LANGUAGES STRIP */}
      <section className="bg-[#F2F1EC] py-12 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-lg">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#006B43] inline-flex items-center gap-1.5">
                <Languages className="w-4 h-4" />
                Multilingual Marketplace
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-black">
                Collaborate in your preferred Indian language
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600">
                Connect with creators fluent in Hindi, English, Marathi, Tamil, Bengali, Malayalam, and regional dialects.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-xl lg:justify-end">
              {INDIAN_LANGUAGES_LIST.slice(0, 14).map((lang) => (
                <Link
                  key={lang}
                  href={`/creators?language=${encodeURIComponent(lang)}`}
                  className="px-3.5 py-1.5 rounded-full bg-[#F2F1EC] hover:bg-black hover:text-white border border-neutral-200 text-xs font-bold text-black transition-colors whitespace-nowrap"
                >
                  {lang}
                </Link>
              ))}
              <Link
                href="/creators"
                className="px-3.5 py-1.5 rounded-full bg-[#34E0A1] text-black text-xs font-extrabold hover:bg-[#22CE8E] transition-colors"
              >
                + View all {INDIAN_LANGUAGES_LIST.length} languages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. VERIFIED TRAVELER & CLIENT REVIEWS */}
      {recentReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#006B43]">
                Verified Deliverables
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mt-0.5">
                Client Testimonials &amp; Reviews
              </h2>
            </div>
            <Link
              href="/creators"
              className="text-xs sm:text-sm font-bold text-[#006B43] hover:underline"
            >
              Hire a verified creator &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {recentReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <StarRatingDisplay rating={rev.rating} size="sm" />
                    <span className="text-[11px] text-neutral-400 font-medium">
                      Verified Assignment
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-700 italic leading-relaxed line-clamp-4">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="font-bold text-black">{rev.user.name}</span>
                  <span className="text-neutral-500">
                    Creator: <strong className="text-black">{rev.creator.displayName}</strong> ({rev.creator.city})
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 9. TRAVEL GEAR ESSENTIALS */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#006B43]">
                India Travel Gear
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-black tracking-tight mt-0.5">
                Top Essentials for Your Journey
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                Field-tested gear curated for mountain treks, rail journeys, and domestic travel.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
            >
              Visit Travel Shop
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-neutral-200 overflow-hidden p-5 flex flex-col justify-between gap-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="h-40 bg-[#F2F1EC] rounded-xl overflow-hidden flex items-center justify-center p-4">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#EAFBF4] text-[#004F32]">
                      {p.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-black mt-1 line-clamp-1">
                      {p.name}
                    </h3>
                    <p className="text-xs text-neutral-600 line-clamp-2 mt-1">
                      {p.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
                  <span className="text-xs font-medium text-neutral-500">
                    Field Tested Travel Gear
                  </span>
                  <a
                    href={p.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 rounded-full bg-black hover:bg-[#34E0A1] text-white hover:text-black text-xs font-bold transition-colors"
                  >
                    View Gear &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 10. PARTNER WITH TRAVAGO (CREATORS & BUSINESS BRANDS & TRIP PLANNERS) */}
      <section className="bg-gradient-to-b from-[#F9F9F7] via-white to-[#F0FAF5] border-t border-neutral-200/90 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAFBF4] border border-[#00AA6C]/25 text-[#006B43] text-xs font-extrabold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
              Government &amp; Portfolio Verified Network
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight">
              Partner with Travago India
            </h2>
            <p className="text-xs sm:text-base text-neutral-600 mt-2 max-w-2xl mx-auto leading-relaxed">
              All regular signups register as Travellers. To monetize your travel media, hire vetted creators, or publish packaged tours, join our verified partner ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {/* Card 1: Creator */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#EAFBF4] text-[#006B43] flex items-center justify-center border border-emerald-100 shadow-2xs">
                    <Camera className="w-6 h-6 text-[#00AA6C]" />
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-emerald-50 text-[#006B43] border border-emerald-200/60">
                    Instant Setup
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-neutral-900 group-hover:text-[#006B43] transition-colors">
                    Join as Travel Creator
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    For photographers, drone pilots, and Reel makers. Showcase packages, get booked by travellers, and apply for paid resort campaigns.
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-neutral-100 text-xs sm:text-sm text-neutral-700">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                    <span><strong>Keep 90%</strong> of booking revenue (10% platform fee)</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                    <span>Publish multi-tier packages, video showreel &amp; gear list</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                    <span><strong>Apply for sponsored trips</strong> with complimentary luxury stays</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between gap-3">
                <span className="text-xs text-neutral-500 font-medium">
                  Approval: <strong className="text-neutral-800">Instant</strong>
                </span>
                <Link
                  href="/creator/register"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#00AA6C] hover:bg-[#008A57] text-white text-xs font-extrabold shadow-sm hover:shadow transition-all group-hover:translate-x-0.5"
                >
                  Join as Creator &rarr;
                </Link>
              </div>
            </div>

            {/* Card 2: Brand / Business */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center border border-purple-100 shadow-2xs">
                    <Building2 className="w-6 h-6 text-purple-600" />
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-purple-50 text-purple-700 border border-purple-200/60">
                    Hotels &amp; Brands
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-neutral-900 group-hover:text-purple-700 transition-colors">
                    Partner as Brand / Hotel
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    For luxury resorts, boutique homestays, tourism boards, and agencies. Hire top travel creators and publish sponsored marketing trips.
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-neutral-100 text-xs sm:text-sm text-neutral-700">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <span><strong>Post campaigns</strong> with custom budget &amp; deliverables</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <span>Host sponsored trips with complimentary room nights</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                    <span><strong>Escrow safety:</strong> Pay only when media is approved</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between gap-3">
                <span className="text-xs text-neutral-500 font-medium">
                  Portal: <strong className="text-neutral-800">Brand Hub</strong>
                </span>
                <Link
                  href="/business/register"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-black text-white text-xs font-extrabold shadow-sm hover:shadow transition-all group-hover:translate-x-0.5"
                >
                  Register Brand &rarr;
                </Link>
              </div>
            </div>

            {/* Card 3: Trip Planner */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-100 shadow-2xs">
                    <Compass className="w-6 h-6 text-amber-600" />
                  </div>
                  <span className="text-[11px] font-extrabold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60">
                    Tour Captain
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-neutral-900 group-hover:text-amber-700 transition-colors">
                    Trip Planner &amp; Tour Captain
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 leading-relaxed">
                    For licensed tour operators, mountain expedition leaders, and travel agencies. Craft multi-day packaged itineraries and host groups.
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-neutral-100 text-xs sm:text-sm text-neutral-700">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Publish multi-day itineraries</strong> with daily schedules</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>Dedicated Trip Planner Studio dashboard &amp; guests list</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span><strong>Verified badge:</strong> MSME / GSTIN / Tour Agency License</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between gap-3">
                <span className="text-xs text-neutral-500 font-medium">
                  Review: <strong className="text-neutral-800">24-48 hours</strong>
                </span>
                <Link
                  href="/join/planner"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold shadow-sm hover:shadow transition-all group-hover:translate-x-0.5"
                >
                  Apply as Planner &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
