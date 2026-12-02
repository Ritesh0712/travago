"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Camera,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Video,
  X,
  Youtube,
  Play,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { trCategory, trState } from "@/lib/translations";
import { ReelModal, ReelItem } from "@/components/ReelModal";

interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  deliveryDays: number;
  deliverables: string;
}

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  mediaType: string;
  mediaUrl: string;
  thumbnailUrl?: string | null;
  location?: string | null;
}

interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  user: {
    name: string;
    profilePhoto: string;
  };
}

interface CreatorProfileData {
  id: string;
  slug: string;
  displayName: string;
  tagline?: string | null;
  bio: string;
  primaryCategory: string;
  secondaryCategories: string;
  skills: string;
  city: string;
  state: string;
  languages: string;
  startingPrice: number;
  profileImage: string;
  coverImage: string;
  instagramHandle?: string | null;
  instagramFollowers?: number;
  youtubeHandle?: string | null;
  youtubeSubscribers?: number;
  portfolioWebsite?: string | null;
  ratings: number;
  reviewCount: number;
  isVerified: boolean;
  user: {
    id: string;
    name: string;
    email: string;
  };
  services: Service[];
  portfolios: PortfolioItem[];
  reviews: Review[];
}

export default function CreatorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const isHi = language === "hi";

  const [creator, setCreator] = useState<CreatorProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [reelModalOpen, setReelModalOpen] = useState(false);
  const [reelModalIndex, setReelModalIndex] = useState(0);

  // Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [bookingLocation, setBookingLocation] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingRequirements, setBookingRequirements] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [submittingBooking, setSubmittingBooking] = useState(false);

  useEffect(() => {
    const fetchCreator = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/creators/${slug}`, { cache: "no-store" });
        const data = await res.json();
        if (res.ok && data.creator) {
          setCreator(data.creator);
          setBookingLocation(`${data.creator.city}, ${data.creator.state}`);
        }
      } catch (err) {
        console.error("Failed to load creator profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCreator();
  }, [slug]);

  const handleOpenBooking = (service?: Service) => {
    if (!user) {
      router.push(`/login?redirect=/creators/${slug}`);
      return;
    }
    if (service) {
      setSelectedService(service);
      setCustomAmount(service.price.toString());
    } else {
      setSelectedService(null);
      setCustomAmount(creator?.startingPrice.toString() || "5000");
    }
    setIsBookingOpen(true);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!creator || !user) return;

    setSubmittingBooking(true);
    try {
      const res = await fetch("/api/marketplace/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          creatorId: creator.id,
          serviceId: selectedService?.id || null,
          title: selectedService?.title || `Direct Creator Assignment with ${creator.displayName}`,
          location: bookingLocation || `${creator.city}, ${creator.state}`,
          startDate: bookingDate || new Date().toISOString().split("T")[0],
          requirements: bookingRequirements || "Commercial Travel Shoot",
          totalAmount: parseFloat(customAmount) || creator.startingPrice,
          bookingType: "Direct",
        }),
      });

      const data = await res.json();
      if (res.ok && data.booking) {
        setIsBookingOpen(false);
        router.push(`/marketplace/bookings`);
      } else {
        alert(data.error || "Failed to submit booking request.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSubmittingBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-black border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!creator) {
    return (
      <div className="min-h-[60vh] bg-white flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-2xl font-extrabold text-black">Creator Not Found</h2>
        <p className="text-sm text-neutral-600">
          The creator profile you are looking for does not exist or has been relocated.
        </p>
        <Link
          href="/creators"
          className="px-6 py-2.5 rounded-full bg-black text-white text-xs font-bold"
        >
          &larr; Back to Creator Marketplace
        </Link>
      </div>
    );
  }

  const skillsList: string[] = (() => {
    try {
      return JSON.parse(creator.skills);
    } catch {
      return [];
    }
  })();

  const videoReels: ReelItem[] = (creator.portfolios || [])
    .filter((p) => p.mediaType === "video" || p.category?.toLowerCase().includes("reel"))
    .map((p) => ({
      id: p.id,
      title: p.title,
      category: p.category,
      mediaUrl: p.mediaUrl,
      thumbnailUrl: p.mediaUrl.endsWith(".mp4") ? undefined : p.mediaUrl,
      location: p.location,
      creatorName: creator.displayName,
      creatorSlug: creator.slug,
      creatorImage: creator.profileImage,
      creatorStartingPrice: creator.startingPrice,
    }));

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Cover Image & Header Banner */}
      <div className="relative h-64 sm:h-80 md:h-96 w-full bg-neutral-900 overflow-hidden">
        <img
          src={creator.coverImage || "/images/banner-default.jpg"}
          alt={creator.displayName}
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/30" />

        <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
          <Link
            href="/creators"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-bold transition-colors"
          >
            ← {isHi ? "सभी क्रिएटर्स" : "All Creators"}
          </Link>
        </div>
      </div>

      {/* Main Profile Info Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 relative z-10">
        <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <img
              src={creator.profileImage || "/images/avatar-default.svg"}
              alt={creator.displayName}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white shadow-md shrink-0 bg-white"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-black">
                  {creator.displayName}
                </h1>
                {creator.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EAFBF4] text-[#006B43] text-xs font-bold border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" />
                    {isHi ? "सत्यापित क्रिएटर" : "Verified Creator"}
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-800 text-xs font-bold">
                  {trCategory(creator.primaryCategory, language)}
                </span>
              </div>

              {creator.tagline && (
                <p className="text-sm font-semibold text-neutral-700">
                  {creator.tagline}
                </p>
              )}

              <p className="text-xs text-neutral-500 flex items-center gap-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#00AA6C]" />
                  {creator.city}, {trState(creator.state, language)}
                </span>
                <span>&bull;</span>
                <span className="flex items-center gap-1 font-bold text-black">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {creator.ratings.toFixed(1)} ({creator.reviews.length > 0 ? creator.reviews.length : creator.reviewCount} {isHi ? "समीक्षाएं" : "reviews"})
                </span>
              </p>

              {/* Social Metrics */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {creator.instagramHandle && (
                  <a
                    href={`https://instagram.com/${creator.instagramHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 hover:bg-neutral-200 text-black text-xs font-bold transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-pink-600" />
                    <span>@{creator.instagramHandle}</span>
                    <span className="text-neutral-500 font-normal">
                      ({creator.instagramFollowers?.toLocaleString("en-IN")} fans)
                    </span>
                  </a>
                )}

                {creator.youtubeHandle && (
                  <a
                    href={`https://youtube.com/@${creator.youtubeHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 hover:bg-neutral-200 text-black text-xs font-bold transition-colors"
                  >
                    <Youtube className="w-3.5 h-3.5 text-red-600" />
                    <span>{creator.youtubeHandle}</span>
                  </a>
                )}

                {creator.portfolioWebsite && (
                  <a
                    href={creator.portfolioWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 hover:bg-neutral-200 text-black text-xs font-bold transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 text-blue-600" />
                    <span>Website</span>
                    <ExternalLink className="w-3 h-3 text-neutral-400" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row md:flex-col items-stretch md:items-end gap-2.5 shrink-0 pt-2 md:pt-0">
            <div className="text-left md:text-right">
              <span className="text-xs text-neutral-500 font-semibold block">
                {t("creators.startingPkg", "Starting Package")}
              </span>
              <span className="text-2xl font-black text-black">
                ₹{creator.startingPrice.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {videoReels.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setReelModalIndex(0);
                    setReelModalOpen(true);
                  }}
                  className="px-4 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  {t("creators.watchReels", "Watch Reels")} ({videoReels.length})
                </button>
              )}
              <Link
                href={`/marketplace/messages?withUserId=${creator.user.id}`}
                className="px-4 py-3 rounded-full border border-neutral-300 hover:bg-neutral-50 text-black font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#006B43]" />
                {t("creators.chat", "Chat")}
              </Link>
              <button
                type="button"
                onClick={() => handleOpenBooking()}
                className="px-6 py-3 rounded-full bg-black hover:bg-neutral-800 text-white font-extrabold text-xs sm:text-sm transition-colors shadow-xs cursor-pointer"
              >
                {t("creators.hire", "Hire Creator")} →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Details & Portfolio Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (Bio, Portfolio, Skills) */}
        <div className="lg:col-span-8 space-y-10">
          {/* About & Bio */}
          <section className="space-y-3">
            <h2 className="text-xl font-extrabold text-black">{t("creators.about", "About the Creator")}</h2>
            <p className="text-sm text-neutral-700 leading-relaxed whitespace-pre-line">
              {creator.bio}
            </p>

            {skillsList.length > 0 && (
              <div className="pt-2">
                <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-2">
                  {t("creators.skillsEquip", "Skills & Equipment")}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {skillsList.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-bold border border-emerald-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Media Portfolio Gallery */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-black flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#00AA6C]" />
                {t("creators.visualPortfolio", "Visual Portfolio")} ({creator.portfolios.length} {isHi ? "आइटम" : "items"})
              </h2>
            </div>

            {creator.portfolios.length === 0 ? (
              <p className="text-sm text-neutral-500 italic">
                {isHi ? "अभी कोई पोर्टफोलियो मीडिया अपलोड नहीं किया गया है।" : "No portfolio media uploaded yet."}
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {creator.portfolios.map((item) => {
                  const isVideo = item.mediaType === "video" || item.category?.toLowerCase().includes("reel");
                  const vIndex = videoReels.findIndex((r) => r.id === item.id);
                  const previewImg = item.mediaUrl.endsWith(".mp4") ? (item.thumbnailUrl || creator.coverImage) : item.mediaUrl;
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (isVideo && vIndex >= 0) {
                          setReelModalIndex(vIndex);
                          setReelModalOpen(true);
                        } else {
                          setSelectedPhoto(item.mediaUrl);
                        }
                      }}
                      className="group relative h-48 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 cursor-pointer shadow-2xs hover:shadow-md transition-all"
                    >
                      {isVideo ? (
                        <div className="relative w-full h-full bg-neutral-900">
                          <img
                            src={previewImg}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-xs z-10">
                            <Play className="w-2.5 h-2.5 fill-white" /> {t("creators.reelBtn", "Reel")}
                          </div>
                        </div>
                      ) : (
                        <img
                          src={item.mediaUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white z-10">
                        <p className="text-xs font-extrabold truncate">
                          {item.title}
                        </p>
                        {item.location && (
                          <p className="text-[10px] text-white/80 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-[#34E0A1]" />
                            {item.location}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Client Reviews */}
          <section className="space-y-4 pt-4 border-t border-neutral-200">
            <h2 className="text-xl font-extrabold text-black flex items-center gap-2">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              {t("creators.reviews", "Verified Client Reviews")} ({creator.reviews.length})
            </h2>

            {creator.reviews.length === 0 ? (
              <div className="bg-[#FAFAF8] p-6 rounded-2xl border border-neutral-200 text-center">
                <p className="text-xs sm:text-sm text-neutral-600">
                  {isHi
                    ? "इस क्रिएटर की प्रोफ़ाइल सत्यापित है। पूर्ण किए गए प्रोजेक्ट्स के बाद ग्राहक समीक्षाएं यहां दिखाई देंगी।"
                    : "This creator has maintained verified status. Client reviews appear here following completed assignments."}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {creator.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-2xl border border-neutral-200 bg-white space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={rev.user.profilePhoto || "/images/avatar-default.svg"}
                          alt={rev.user.name}
                          className="w-8 h-8 rounded-full object-cover border border-neutral-200"
                        />
                        <div>
                          <p className="text-xs font-bold text-black">
                            {rev.user.name}
                          </p>
                          <p className="text-[10px] text-neutral-400">
                            {new Date(rev.createdAt).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs font-bold text-black">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {rev.rating} / 5
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column (Service Packages & Direct Hire Box) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-[#FAFAF8] rounded-3xl border border-neutral-200 p-5 sm:p-6 space-y-4 sticky top-24 shadow-xs">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-black text-base sm:text-lg">
                {t("creators.services", "Service Packages")}
              </h3>
              <span className="text-xs font-bold text-[#006B43]">
                {creator.services.length} {t("creators.available", "available")}
              </span>
            </div>

            {creator.services.length === 0 ? (
              <div className="p-4 rounded-2xl bg-white border border-neutral-200 text-center space-y-2">
                <p className="text-xs text-neutral-600">
                  Custom rates starting at ₹{creator.startingPrice.toLocaleString("en-IN")} per project.
                </p>
                <button
                  type="button"
                  onClick={() => handleOpenBooking()}
                  className="w-full py-2.5 rounded-full bg-black text-white text-xs font-bold"
                >
                  Request Custom Quote
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {creator.services.map((svc) => (
                  <div
                    key={svc.id}
                    className="p-4 rounded-2xl bg-white border border-neutral-200 hover:border-black transition-all space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-extrabold text-black text-sm">
                        {svc.title}
                      </h4>
                      <span className="text-sm font-black text-black shrink-0">
                        ₹{svc.price.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {svc.description}
                    </p>

                    <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-neutral-400" />
                        {svc.deliveryDays} {t("creators.daysDelivery", "Days Delivery")}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenBooking(svc)}
                        className="px-3.5 py-1.5 rounded-full bg-black hover:bg-[#00AA6C] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        {t("creators.bookPackage", "Book Package")} →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-neutral-200 space-y-2 text-xs text-neutral-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#00AA6C] shrink-0" />
                <span>Travago Pay Escrow: Funds released only after deliverable approval</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0" />
                <span>Official commercial usage rights included in deliverables</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Photo Preview */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 text-white hover:bg-white/40 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedPhoto}
            alt="Portfolio full view"
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Direct Booking Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 space-y-5 relative shadow-2xl animate-in zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => setIsBookingOpen(false)}
              className="absolute top-5 right-5 p-1 rounded-full text-neutral-400 hover:text-black"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#006B43] bg-emerald-50 px-2.5 py-0.5 rounded-full">
                {t("creators.hire", "Hire Creator")}
              </span>
              <h3 className="text-xl font-black text-black mt-1">
                {isHi ? `${creator.displayName} को बुक करें` : `Book ${creator.displayName}`}
              </h3>
              <p className="text-xs text-neutral-600 mt-0.5">
                {selectedService ? selectedService.title : (isHi ? "कस्टम फोटोग्राफी व वीडियो शूट" : "Custom Photography & Video Shoot")}
              </p>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  {isHi ? "शूट स्थान / गंतव्य" : "Shoot Location / Destination"}
                </label>
                <input
                  type="text"
                  required
                  value={bookingLocation}
                  onChange={(e) => setBookingLocation(e.target.value)}
                  placeholder="e.g. Udaipur City Palace, Goa, Spiti Valley..."
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-neutral-800 mb-1">
                    {isHi ? "संभावित तिथि" : "Tentative Date"}
                  </label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-neutral-800 mb-1">
                    {isHi ? "बजट (₹ INR)" : "Budget (₹ INR)"}
                  </label>
                  <input
                    type="number"
                    required
                    min={1000}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-neutral-800 mb-1">
                  {isHi ? "डिलिवरेबल्स और शूट विवरण" : "Deliverables & Assignment Brief"}
                </label>
                <textarea
                  rows={3}
                  required
                  value={bookingRequirements}
                  onChange={(e) => setBookingRequirements(e.target.value)}
                  placeholder={isHi ? "बताएं कि आपको किस प्रकार का कंटेंट चाहिए..." : "Describe what content you need (e.g. 2 Reels, drone b-roll, property photos, couple portraits)..."}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
              </div>

              <div className="bg-[#F2F1EC] p-3 rounded-xl text-neutral-700 text-xs space-y-1">
                <div className="flex justify-between font-medium">
                  <span>{isHi ? "प्रोजेक्ट राशि:" : "Project Amount:"}</span>
                  <span className="font-bold">₹{parseFloat(customAmount || "0").toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-neutral-500 text-[11px]">
                  <span>{isHi ? "प्लेटफॉर्म शुल्क (10%):" : "Platform Fee (10%):"}</span>
                  <span>{isHi ? "शामिल" : "Included"}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsBookingOpen(false)}
                  className="w-1/2 py-2.5 rounded-full border border-neutral-300 font-bold text-neutral-700"
                >
                  {t("common.cancel", "Cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submittingBooking}
                  className="w-1/2 py-2.5 rounded-full bg-black text-white font-extrabold hover:bg-neutral-800 transition-colors disabled:opacity-50"
                >
                  {submittingBooking ? (isHi ? "सबमिट हो रहा है..." : "Submitting...") : (isHi ? "अनुरोध भेजें →" : "Send Request →")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* INSTAGRAM / YOUTUBE REELS VIDEO MODAL */}
      <ReelModal
        isOpen={reelModalOpen}
        onClose={() => setReelModalOpen(false)}
        reels={videoReels}
        initialIndex={reelModalIndex}
      />
    </div>
  );
}
