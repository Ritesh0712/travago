"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Edit3,
  ExternalLink,
  FileText,
  ImagePlus,
  Loader2,
  MapPin,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  ALL_INDIAN_CITIES,
  ALL_INDIAN_STATES_AND_UTS,
  getCitiesForState,
  INDIAN_LANGUAGES_LIST,
} from "@/lib/india-data";
import { formatCurrency } from "@/lib/slots";
import { buildEmptyItinerary, TripDayItem } from "@/lib/trips";
import { ImageUploadField } from "@/components/ImageUploadField";
import { ProfileEditor } from "@/components/ProfileEditor";

interface PlannerTrip {
  id: string;
  title: string;
  originCity: string;
  destination: string;
  state: string;
  durationDays: number;
  price: number;
  maxGroupSize: number;
  languages: string;
  pickupPoint: string;
  coverImage: string;
  galleryImages: string[];
  summary: string;
  inclusions: string;
  exclusions: string;
  itinerary: TripDayItem[];
  status: string;
  adminNote?: string | null;
  bookingCount?: number;
  createdAt: string;
}

interface PlannerBooking {
  id: string;
  startDate: string;
  guests: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  paymentTxnRef?: string | null;
  paymentMethod?: string | null;
  travelerPhone?: string | null;
  notes?: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    profilePhoto: string;
  };
  trip: {
    id: string;
    title: string;
    originCity: string;
    destination: string;
    durationDays: number;
    coverImage: string;
  };
}

type PlannerTab = "trips" | "editor" | "bookings" | "profile";

const STATUS_BADGE: Record<string, string> = {
  Approved: "bg-[#EAFBF4] text-[#004F32] border-[#34E0A1]",
  "Pending Review": "bg-amber-50 text-amber-800 border-amber-200",
  Rejected: "bg-rose-50 text-rose-700 border-rose-200",
};

export default function PlannerDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";
  const [activeTab, setActiveTab] = useState<PlannerTab>("trips");
  const [trips, setTrips] = useState<PlannerTrip[]>([]);
  const [bookings, setBookings] = useState<PlannerBooking[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [originCity, setOriginCity] = useState("");
  const [destination, setDestination] = useState("");
  const [stateName, setStateName] = useState("Uttarakhand");
  const [durationDays, setDurationDays] = useState(5);
  const [price, setPrice] = useState("14999");
  const [maxGroupSize, setMaxGroupSize] = useState("12");
  const [languages, setLanguages] = useState("Hindi, English");
  const [pickupPoint, setPickupPoint] = useState("");
  const [coverImage, setCoverImage] = useState(
    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80"
  );
  const [galleryImages, setGalleryImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
  ]);
  const [newGalleryUrl, setNewGalleryUrl] = useState("");
  const [summary, setSummary] = useState("");
  const [inclusions, setInclusions] = useState(
    "Mountain hotel/camp stays, Daily Breakfast & Dinner, AC Tempo Traveller transfers, Certified Trip Captain"
  );
  const [exclusions, setExclusions] = useState(
    "Personal lunches, pony/helicopter tickets, travel insurance"
  );
  const [itinerary, setItinerary] = useState<TripDayItem[]>(() =>
    buildEmptyItinerary(5)
  );

  const [saving, setSaving] = useState(false);
  const [partnerApplication, setPartnerApplication] = useState<{
    id: string;
    type: string;
    status: string;
    documentType: string;
    documentNumber: string;
    createdAt: string;
    adminNote?: string | null;
  } | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const fetchPlannerData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [tripsRes, bookingsRes] = await Promise.all([
        fetch("/api/trips?mine=true"),
        fetch("/api/trip-bookings"),
      ]);
      if (tripsRes.ok) {
        const d = await tripsRes.json();
        setTrips(d.trips || []);
      }
      if (bookingsRes.ok) {
        const b = await bookingsRes.json();
        setBookings(b.plannerTripBookings || []);
      }
    } catch {
      // ignore
    } finally {
      setLoadingData(false);
    }
  }, []);

  const checkApplicationStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/partner-applications/status");
      if (res.ok) {
        const d = await res.json();
        if (d.application) {
          setPartnerApplication(d.application);
        }
      }
    } catch {
      // ignore
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (user && (user.role === "planner" || user.role === "admin")) {
      fetchPlannerData();
    } else if (user) {
      checkApplicationStatus();
    } else if (!authLoading) {
      setLoadingData(false);
    }
  }, [user, authLoading, fetchPlannerData, checkApplicationStatus]);

  const handleDurationChange = (nextDays: number) => {
    const safeDays = Math.max(1, Math.min(15, nextDays || 1));
    setDurationDays(safeDays);
    setItinerary((prev) => buildEmptyItinerary(safeDays, prev));
  };

  const updateDayField = (
    idx: number,
    field: keyof TripDayItem,
    value: string
  ) => {
    setItinerary((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [field]: value } : item))
    );
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setOriginCity("");
    setDestination("");
    setStateName("Uttarakhand");
    setDurationDays(5);
    setPrice("14999");
    setMaxGroupSize("12");
    setLanguages("Hindi, English");
    setPickupPoint("");
    setCoverImage("/images/trip-rishikesh.svg");
    setGalleryImages(["/images/trip-rishikesh.svg"]);
    setSummary("");
    setInclusions(
      "Mountain hotel/camp stays, Daily Breakfast & Dinner, AC Tempo Traveller transfers, Certified Trip Captain"
    );
    setExclusions(
      "Personal lunches, pony/helicopter tickets, travel insurance"
    );
    setItinerary(buildEmptyItinerary(5));
  };

  const fillKedarnathTemplate = () => {
    setEditingId(null);
    setTitle("Rishikesh to Kedarnath 5-Day Express Yatra");
    setOriginCity("Rishikesh");
    setDestination("Kedarnath Dham");
    setStateName("Uttarakhand");
    setDurationDays(5);
    setPrice("13999");
    setMaxGroupSize("12");
    setLanguages("Hindi, English, Garhwali");
    setPickupPoint("Rishikesh Tapovan / Natraj Chowk at 6:00 AM");
    setCoverImage(
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80"
    );
    setGalleryImages([
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80",
    ]);
    setSummary(
      "5-day curated pilgrimage & alpine trek from Rishikesh to Kedarnath Dham via Devprayag, Guptkashi, and Sonprayag with comfortable stays and verified trek leads."
    );
    setInclusions(
      "4 nights mountain hotels/camps, Daily Breakfast & Sattvic Dinner, Rishikesh-Sonprayag AC Traveller, Trek Leader & First-Aid"
    );
    setExclusions("Pony/Palki/Heli fares, Personal lunch & snacks");
    setItinerary([
      {
        day: 1,
        title: "Rishikesh to Guptkashi via Devprayag",
        description:
          "Depart Rishikesh at 6 AM. Witness Devprayag Sangam & Rudraprayag before evening check-in at Guptkashi.",
        stay: "Mountain View Camp, Guptkashi",
        meals: "Dinner",
        photo:
          "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80",
      },
      {
        day: 2,
        title: "Guptkashi to Gaurikund & 16 km Kedarnath Trek",
        description:
          "Shuttle to Gaurikund hot springs and scenic alpine ascent via Bheembali & Lincholi to Shri Kedarnath Ji Base Camp.",
        stay: "Heated Base Camp near Temple",
        meals: "Breakfast & Dinner",
        photo:
          "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
      },
      {
        day: 3,
        title: "Morning Kedarnath Aarti & Bhairavnath Trail",
        description:
          "Early morning temple darshan, trek up to Bhairavnath viewpoint, and relaxed acclimatization walk around Mandakini valley.",
        stay: "Heated Base Camp near Temple",
        meals: "Breakfast & Dinner",
        photo:
          "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
      },
      {
        day: 4,
        title: "Descent to Gaurikund & Drive to Srinagar Garhwal",
        description:
          "Morning descent from Kedarnath to Sonprayag followed by riverside drive to Srinagar Garhwal.",
        stay: "Alaknanda Heritage Inn, Srinagar",
        meals: "Breakfast & Dinner",
        photo:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      },
      {
        day: 5,
        title: "Srinagar to Rishikesh Triveni Ghat Return",
        description:
          "Breakfast overlooking Alaknanda river, return to Rishikesh by afternoon for Ganga Aarti & drop-off.",
        stay: "Trip Concludes in Rishikesh",
        meals: "Breakfast",
        photo:
          "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80",
      },
    ]);
  };

  const startEditing = (trip: PlannerTrip) => {
    setEditingId(trip.id);
    setTitle(trip.title);
    setOriginCity(trip.originCity);
    setDestination(trip.destination);
    setStateName(trip.state);
    setDurationDays(trip.durationDays);
    setPrice(String(trip.price));
    setMaxGroupSize(String(trip.maxGroupSize));
    setLanguages(trip.languages);
    setPickupPoint(trip.pickupPoint);
    setCoverImage(trip.coverImage);
    setGalleryImages(
      trip.galleryImages?.length ? trip.galleryImages : [trip.coverImage]
    );
    setSummary(trip.summary);
    setInclusions(trip.inclusions);
    setExclusions(trip.exclusions);
    setItinerary(buildEmptyItinerary(trip.durationDays, trip.itinerary));
    setFeedback(null);
    setActiveTab("editor");
  };

  const addGalleryPhoto = (url: string) => {
    const clean = url.trim();
    if (!clean) return;
    if (!galleryImages.includes(clean)) {
      setGalleryImages((prev) => [...prev, clean]);
    }
    setNewGalleryUrl("");
  };

  const handleSaveTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSaving(true);

    try {
      const payload = {
        title,
        originCity,
        destination,
        state: stateName,
        durationDays,
        price: Number(price),
        maxGroupSize: Number(maxGroupSize),
        languages,
        pickupPoint,
        coverImage,
        galleryImages,
        summary,
        inclusions,
        exclusions,
        itinerary,
      };

      const url = editingId ? `/api/trips/${editingId}` : "/api/trips";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Could not save trip package.",
        });
        setSaving(false);
        return;
      }

      await fetchPlannerData();
      resetForm();
      setActiveTab("trips");
      setFeedback({
        type: "success",
        text: editingId
          ? "Trip package updated and sent back to Admin Review before going live."
          : "Trip package submitted! Status is Pending Review — it will appear on Travago once an Admin approves it.",
      });
    } catch {
      setFeedback({ type: "error", text: "Network error while saving trip." });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTrip = async (id: string) => {
    if (!confirm("Delete this trip package permanently?")) return;
    const res = await fetch(`/api/trips/${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchPlannerData();
      setFeedback({ type: "success", text: "Trip package deleted." });
    }
  };

  const handleBookingStatus = async (bookingId: string, status: string) => {
    const res = await fetch(`/api/trip-bookings/${bookingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await fetchPlannerData();
    }
  };

  if (authLoading || loadingData) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#00AA6C]" />
      </div>
    );
  }

  if (!user || (user.role !== "planner" && user.role !== "admin")) {
    // If logged-in user has an active partner application:
    if (user && partnerApplication) {
      if (partnerApplication.status === "Pending Review") {
        return (
          <div className="bg-[#F2F1EC] min-h-[75vh] flex items-center justify-center px-4 py-12">
            <div className="max-w-xl w-full bg-white rounded-3xl border border-neutral-200 p-8 text-center space-y-6 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
                <Clock className="w-8 h-8 animate-pulse" />
              </div>
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold uppercase tracking-wider">
                  Verification in Progress
                </span>
                <h1 className="text-2xl font-extrabold text-black tracking-tight">
                  Trip Planner Application Under Review
                </h1>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Thank you, <strong>{user.name}</strong>. Your application to publish multi-day trip packages and expeditions on Travago India is currently undergoing credential and document verification by our Admin team.
                </p>
              </div>

              <div className="bg-neutral-50 rounded-2xl p-4 text-left border border-neutral-200 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-medium">Submitted Document:</span>
                  <span className="font-bold text-black">{partnerApplication.documentType} ({partnerApplication.documentNumber})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-medium">Application Date:</span>
                  <span className="font-bold text-black">{new Date(partnerApplication.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-medium">Status:</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">Pending Admin Approval</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  type="button"
                  onClick={() => checkApplicationStatus()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#006B43] hover:bg-[#004F32] text-white font-extrabold text-xs sm:text-sm transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh Verification Status
                </button>
                <Link
                  href="/"
                  className="px-6 py-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-black font-bold text-xs sm:text-sm transition-colors"
                >
                  Return to Home
                </Link>
              </div>
            </div>
          </div>
        );
      }

      if (partnerApplication.status === "Rejected") {
        return (
          <div className="bg-[#F2F1EC] min-h-[75vh] flex items-center justify-center px-4 py-12">
            <div className="max-w-xl w-full bg-white rounded-3xl border border-rose-200 p-8 text-center space-y-6 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold uppercase tracking-wider">
                  Verification Needs Update
                </span>
                <h1 className="text-2xl font-extrabold text-black tracking-tight">
                  Application Not Approved
                </h1>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Our Admin team was unable to verify your submitted documents.
                </p>
              </div>

              {partnerApplication.adminNote && (
                <div className="bg-rose-50 rounded-2xl p-4 text-left border border-rose-200 text-xs text-rose-800">
                  <p className="font-bold mb-1">Admin Feedback:</p>
                  <p>{partnerApplication.adminNote}</p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <Link
                  href="/join/planner"
                  className="px-6 py-3 rounded-full bg-[#006B43] hover:bg-[#004F32] text-white font-extrabold text-xs sm:text-sm transition-colors"
                >
                  Re-apply with Updated Documents →
                </Link>
              </div>
            </div>
          </div>
        );
      }
    }

    // Default screen for Travellers or Logged-out users
    return (
      <div className="bg-[#F2F1EC] min-h-[75vh] flex items-center justify-center px-4 py-12">
        <div className="max-w-xl w-full bg-white rounded-3xl border border-neutral-200 p-8 text-center space-y-6 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-[#EAFBF4] text-[#004F32] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-bold uppercase tracking-wider">
              Verification Required
            </span>
            <h1 className="text-2xl font-extrabold text-black tracking-tight">
              Travago Trip Planner Studio
            </h1>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Standard signups on Travago are strictly <strong>Traveller accounts</strong>. To publish multi-day itineraries (like Kedarnath, Spiti, or Kerala) and accept customer bookings, you must apply as a verified Tour Operator or Trip Planner with valid business documents (GSTIN/MSME/Tourism License).
            </p>
          </div>

          <div className="bg-neutral-50 rounded-2xl p-4 text-left border border-neutral-200 space-y-2 text-xs text-neutral-600">
            <p className="font-bold text-black flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#006B43]" />
              What you can do once verified:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Create multi-day trips with custom daily schedules and hotel stays</li>
              <li>Add real photos for each day and set group prices in ₹ INR</li>
              <li>Manage traveller bookings, attendee manifests, and trip schedules</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link
              href="/join/planner"
              className="px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm transition-colors shadow-sm"
            >
              Apply as Trip Planner →
            </Link>
            {!user ? (
              <Link
                href="/login?redirect=/planner/dashboard"
                className="px-6 py-3 rounded-full bg-black hover:bg-neutral-800 text-white font-bold text-sm transition-colors"
              >
                Sign In to Existing Account
              </Link>
            ) : (
              <Link
                href="/"
                className="px-6 py-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-black font-bold text-sm transition-colors"
              >
                Back to Home
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const approvedCount = trips.filter((t) => t.status === "Approved").length;
  const pendingCount = trips.filter(
    (t) => t.status === "Pending Review"
  ).length;
  const rejectedCount = trips.filter((t) => t.status === "Rejected").length;

  return (
    <div className="bg-[#F2F1EC] min-h-screen pb-16">
      {/* Forest Green Header Banner */}
      <div className="bg-[#002B11] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#34E0A1] text-black text-xs font-extrabold mb-3">
              <Compass className="w-3.5 h-3.5" />
              {isHi ? "ट्रिप प्लानर स्टूडियो • मॉडरेशन सक्रिय" : "Trip Planner Studio • Moderation Enabled"}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {isHi ? `स्वागत है, ${user.name}` : `Welcome, ${user.name}`}
            </h1>
            <p className="text-sm text-white/80 mt-1 max-w-2xl">
              {isHi
                ? "हर दिन की तस्वीरों के साथ बहु-दिवसीय यात्रा कार्यक्रम बनाएं। एडमिन स्वीकृति के बाद यात्री इन्हें बुक कर सकते हैं।"
                : "Build day-by-day itineraries with photos for every day. New and edited trips undergo Admin review before travellers can book them."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              resetForm();
              setActiveTab("editor");
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm transition-colors shrink-0 self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            {isHi ? "नया टूर पैकेज बनाएं" : "Create New Trip Package"}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-neutral-200 p-5">
            <p className="text-xs font-bold uppercase text-neutral-500">
              Total Packages
            </p>
            <p className="text-2xl font-extrabold text-black mt-1">
              {trips.length}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-neutral-200 p-5">
            <p className="text-xs font-bold uppercase text-[#00AA6C]">
              Approved &amp; Live
            </p>
            <p className="text-2xl font-extrabold text-[#004F32] mt-1">
              {approvedCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-neutral-200 p-5">
            <p className="text-xs font-bold uppercase text-amber-600">
              Pending Admin Review
            </p>
            <p className="text-2xl font-extrabold text-amber-700 mt-1">
              {pendingCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-neutral-200 p-5">
            <p className="text-xs font-bold uppercase text-neutral-500">
              Customer Bookings
            </p>
            <p className="text-2xl font-extrabold text-black mt-1">
              {bookings.length}
            </p>
          </div>
        </div>

        {/* Feedback Alert */}
        {feedback && (
          <div
            className={`p-4 rounded-2xl border flex items-start justify-between gap-3 text-sm font-medium ${
              feedback.type === "success"
                ? "bg-[#EAFBF4] border-[#34E0A1] text-[#004F32]"
                : "bg-rose-50 border-rose-200 text-rose-700"
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs font-bold underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Pill Tab Bar */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("trips")}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
              activeTab === "trips"
                ? "bg-black text-white"
                : "bg-white text-neutral-800 border border-neutral-200 hover:bg-neutral-50"
            }`}
          >
            My Trip Packages ({trips.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("editor")}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
              activeTab === "editor"
                ? "bg-black text-white"
                : "bg-white text-neutral-800 border border-neutral-200 hover:bg-neutral-50"
            }`}
          >
            {editingId ? "Edit Trip Package" : "+ Create Trip Package"}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("bookings")}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${
              activeTab === "bookings"
                ? "bg-black text-white"
                : "bg-white text-neutral-800 border border-neutral-200 hover:bg-neutral-50"
            }`}
          >
            Customer Bookings ({bookings.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("profile")}
            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer ${
              activeTab === "profile"
                ? "bg-[#002B11] text-[#34E0A1]"
                : "bg-white text-neutral-800 border border-neutral-200 hover:bg-neutral-50"
            }`}
          >
            {isHi ? "प्रोफ़ाइल (सभी विवरण)" : "Profile (All Details)"}
          </button>
        </div>

        {/* TAB 1: MY TRIPS */}
        {activeTab === "trips" && (
          <div className="space-y-4">
            {trips.length === 0 ? (
              <div className="bg-white rounded-3xl border border-neutral-200 p-12 text-center space-y-4">
                <p className="text-lg font-extrabold text-black">
                  No trip packages submitted yet
                </p>
                <p className="text-sm text-neutral-600">
                  Add your first multi-day Indian trip with complete day-wise
                  photos and itinerary details.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("editor")}
                  className="px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm"
                >
                  Create First Trip
                </button>
              </div>
            ) : (
              trips.map((trip) => (
                <div
                  key={trip.id}
                  className="bg-white rounded-2xl border border-neutral-200 p-5 sm:p-6 flex flex-col lg:flex-row gap-6"
                >
                  <img
                    src={trip.coverImage}
                    alt={trip.title}
                    className="w-full lg:w-64 h-44 object-cover rounded-xl border border-neutral-100 shrink-0"
                  />
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold border ${
                              STATUS_BADGE[trip.status] ||
                              "bg-neutral-100 text-neutral-800 border-neutral-200"
                            }`}
                          >
                            {trip.status === "Pending Review" && (
                              <Clock className="w-3.5 h-3.5" />
                            )}
                            {trip.status === "Approved" && (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            )}
                            {trip.status}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-[#F2F1EC] text-xs font-bold text-black">
                            {trip.durationDays} Days • {trip.originCity} →{" "}
                            {trip.destination}
                          </span>
                        </div>
                        <h2 className="text-xl font-extrabold text-black">
                          {trip.title}
                        </h2>
                        <p className="text-xs font-semibold text-neutral-500 mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#00AA6C]" />
                          {trip.state} • Pickup: {trip.pickupPoint}
                        </p>
                      </div>

                      <div className="text-left lg:text-right">
                        <p className="text-xl font-extrabold text-black">
                          {formatCurrency(trip.price)}
                        </p>
                        <p className="text-xs text-neutral-500">
                          per traveller • Max {trip.maxGroupSize} guests
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-neutral-700 line-clamp-2">
                      {trip.summary}
                    </p>

                    {/* Day thumbnails preview strip */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {trip.itinerary.map((d) => (
                        <div
                          key={d.day}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F2F1EC] text-xs font-semibold text-neutral-800"
                        >
                          <img
                            src={d.photo || trip.coverImage}
                            alt={`Day ${d.day}`}
                            className="w-5 h-5 rounded object-cover"
                          />
                          <span>
                            Day {d.day}:{" "}
                            {d.title.length > 22
                              ? `${d.title.slice(0, 22)}...`
                              : d.title}
                          </span>
                        </div>
                      ))}
                    </div>

                    {trip.adminNote && (
                      <div
                        className={`p-3 rounded-xl text-xs font-semibold ${
                          trip.status === "Rejected"
                            ? "bg-rose-50 text-rose-700 border border-rose-200"
                            : "bg-[#EAFBF4] text-[#004F32] border border-[#34E0A1]/40"
                        }`}
                      >
                        Admin Review Note: {trip.adminNote}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => startEditing(trip)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black text-white text-xs font-bold hover:bg-neutral-800"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit Trip &amp; Photos
                      </button>

                      {trip.status === "Approved" && (
                        <Link
                          href={`/trips/${trip.id}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#34E0A1] text-black text-xs font-extrabold hover:bg-[#22CE8E]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View Live Trip Page
                        </Link>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDeleteTrip(trip.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}

            {rejectedCount > 0 && (
              <p className="text-xs text-neutral-600">
                Tip: Edit any rejected package to update day details/photos and
                automatically resubmit it for Admin review.
              </p>
            )}
          </div>
        )}

        {/* TAB 2: CREATE / EDIT MULTI-DAY TRIP */}
        {activeTab === "editor" && (
          <form
            onSubmit={handleSaveTrip}
            className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-200 pb-5">
              <div>
                <h2 className="text-2xl font-extrabold text-black">
                  {editingId
                    ? "Edit Multi-Day Trip Package"
                    : "Create New Multi-Day Trip Package"}
                </h2>
                <p className="text-sm text-neutral-600 mt-1">
                  Add full route details, INR pricing, cover &amp; gallery
                  photos, plus day-by-day plans &amp; photos for all{" "}
                  {durationDays} days.
                </p>
              </div>
              {!editingId && (
                <button
                  type="button"
                  onClick={fillKedarnathTemplate}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EAFBF4] text-[#004F32] border border-[#34E0A1] text-xs font-extrabold hover:bg-[#34E0A1]/30 shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Load 5-Day Kedarnath Sample
                </button>
              )}
            </div>

            {/* Route & Basics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="md:col-span-2 lg:col-span-3">
                <label className="block text-sm font-bold text-black mb-1.5">
                  Trip Package Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Rishikesh to Kedarnath 5-Day Sacred Himalayan Yatra"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-1.5">
                  Origin / Departure City *
                </label>
                <input
                  type="text"
                  required
                  list="all-origin-cities"
                  value={originCity}
                  onChange={(e) => setOriginCity(e.target.value)}
                  placeholder="e.g. Rishikesh, Delhi, Dehradun..."
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                />
                <datalist id="all-origin-cities">
                  {ALL_INDIAN_CITIES.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-1.5">
                  Destination *
                </label>
                <input
                  type="text"
                  required
                  list="state-destinations"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={`e.g. ${
                    getCitiesForState(stateName)[0] || "Kedarnath & Chopta"
                  }`}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                />
                <datalist id="state-destinations">
                  {getCitiesForState(stateName).map((c) => (
                    <option key={`dest-st-${c}`} value={c}>
                      {c} ({stateName})
                    </option>
                  ))}
                  {ALL_INDIAN_CITIES.map((c) => (
                    <option key={`dest-all-${c}`} value={c} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-1.5">
                  Indian State / UT (36 States &amp; UTs) *
                </label>
                <select
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm bg-white focus:ring-2 focus:ring-[#00AA6C] outline-none"
                >
                  {ALL_INDIAN_STATES_AND_UTS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-1.5">
                  Total Trip Days (1–15) *
                </label>
                <input
                  type="number"
                  min={1}
                  max={15}
                  required
                  value={durationDays}
                  onChange={(e) => handleDurationChange(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-1.5">
                  Package Price per Person (₹ INR) *
                </label>
                <input
                  type="number"
                  min={500}
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-1.5">
                  Max Group Size *
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  required
                  value={maxGroupSize}
                  onChange={(e) => setMaxGroupSize(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-black mb-1.5">
                  Exact Pickup Point &amp; Time *
                </label>
                <input
                  type="text"
                  required
                  value={pickupPoint}
                  onChange={(e) => setPickupPoint(e.target.value)}
                  placeholder="e.g. Tapovan / Rishikesh ISBT at 6:30 AM"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-bold text-black">
                    Languages Supported *
                  </label>
                  <select
                    defaultValue=""
                    onChange={(e) => {
                      const l = e.target.value;
                      if (l) {
                        const current = languages
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean);
                        if (!current.includes(l)) {
                          setLanguages([...current, l].join(", "));
                        }
                        e.target.value = "";
                      }
                    }}
                    className="text-xs font-semibold px-2 py-0.5 rounded-lg border border-neutral-300 bg-[#F2F1EC] text-black"
                  >
                    <option value="" disabled>
                      + Add Language (36)...
                    </option>
                    {INDIAN_LANGUAGES_LIST.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  required
                  value={languages}
                  onChange={(e) => setLanguages(e.target.value)}
                  placeholder="Hindi, English, Garhwali"
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                />
              </div>
            </div>

            {/* Cover Photo & Gallery */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2 border-t border-neutral-100">
              <ImageUploadField
                label="Main Cover Photo *"
                value={coverImage}
                onChange={setCoverImage}
              />

              <div className="space-y-3">
                <label className="block text-sm font-bold text-black">
                  Trip Photo Gallery ({galleryImages.length} photos)
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {galleryImages.map((imgUrl, idx) => (
                    <div key={`${imgUrl}-${idx}`} className="relative group">
                      <img
                        src={imgUrl}
                        alt={`Gallery ${idx + 1}`}
                        className="w-20 h-16 rounded-xl object-cover border border-neutral-200"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryImages((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-xs"
                        aria-label="Remove gallery photo"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newGalleryUrl}
                    onChange={(e) => setNewGalleryUrl(e.target.value)}
                    placeholder="Paste gallery image URL or /images/trip-ladakh.svg"
                    className="flex-1 px-3 py-2 rounded-xl border border-neutral-300 text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                  <button
                    type="button"
                    onClick={() => addGalleryPhoto(newGalleryUrl)}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-neutral-900 text-white text-xs font-bold hover:bg-black"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    Add Photo
                  </button>
                </div>
              </div>
            </div>

            {/* Summary / Inclusions / Exclusions */}
            <div className="space-y-4 pt-2 border-t border-neutral-100">
              <div>
                <label className="block text-sm font-bold text-black mb-1.5">
                  Trip Overview &amp; Highlights *
                </label>
                <textarea
                  rows={3}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe the route experience, transport, altitude comfort, and highlights..."
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-black mb-1.5">
                    What&apos;s Included (comma separated)
                  </label>
                  <textarea
                    rows={2}
                    value={inclusions}
                    onChange={(e) => setInclusions(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-black mb-1.5">
                    What&apos;s Excluded
                  </label>
                  <textarea
                    rows={2}
                    value={exclusions}
                    onChange={(e) => setExclusions(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 text-sm focus:ring-2 focus:ring-[#00AA6C] outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Dynamic Day-by-Day Itinerary with Photos */}
            <div className="space-y-4 pt-4 border-t border-neutral-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold text-black">
                    Full {durationDays}-Day Itinerary &amp; Per-Day Photos
                  </h3>
                  <p className="text-xs text-neutral-600">
                    Travellers review every day&apos;s plan, stay, meals, and
                    photo before booking your trip.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-extrabold">
                  {itinerary.length} Days Configured
                </span>
              </div>

              <div className="space-y-5">
                {itinerary.map((dayItem, idx) => (
                  <div
                    key={dayItem.day}
                    className="rounded-2xl border border-neutral-200 bg-[#F9F9F6] p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black text-white text-xs font-extrabold">
                        Day {dayItem.day}
                      </span>
                      <span className="text-xs font-semibold text-neutral-500">
                        {originCity || "Origin"} →{" "}
                        {destination || "Destination"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-3">
                        <label className="block text-xs font-bold text-black mb-1">
                          Day {dayItem.day} Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={dayItem.title}
                          onChange={(e) =>
                            updateDayField(idx, "title", e.target.value)
                          }
                          placeholder={`e.g. Day ${dayItem.day}: Rishikesh to Guptkashi via Devprayag`}
                          className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 bg-white text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                        />
                      </div>

                      <div className="md:col-span-2 space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-black mb-1">
                            Detailed Day {dayItem.day} Plan *
                          </label>
                          <textarea
                            rows={3}
                            required
                            value={dayItem.description}
                            onChange={(e) =>
                              updateDayField(idx, "description", e.target.value)
                            }
                            placeholder="Explain route timings, sightseeing stops, trek distance, and darshan plan..."
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 bg-white text-sm outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-black mb-1">
                              Overnight Stay
                            </label>
                            <input
                              type="text"
                              value={dayItem.stay}
                              onChange={(e) =>
                                updateDayField(idx, "stay", e.target.value)
                              }
                              placeholder="e.g. Boutique Camp, Guptkashi"
                              className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-white text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-black mb-1">
                              Meals Included
                            </label>
                            <input
                              type="text"
                              value={dayItem.meals}
                              onChange={(e) =>
                                updateDayField(idx, "meals", e.target.value)
                              }
                              placeholder="e.g. Breakfast & Dinner"
                              className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-white text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <ImageUploadField
                          label={`Day ${dayItem.day} Photo`}
                          value={dayItem.photo || coverImage}
                          onChange={(val) => updateDayField(idx, "photo", val)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#EAFBF4] border border-[#34E0A1] p-4 text-xs font-semibold text-[#004F32] flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0" />
              <span>
                Moderation Rule: Submitting saves this package with status{" "}
                <strong>Pending Review</strong>. It stays hidden from travellers
                until a Travago Admin approves it.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="px-8 py-3 rounded-full bg-[#34E0A1] hover:bg-[#22CE8E] text-black font-extrabold text-sm disabled:opacity-60 transition-colors"
              >
                {saving
                  ? "Submitting..."
                  : editingId
                  ? "Update & Resubmit for Admin Review"
                  : "Submit Trip for Admin Review"}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetForm();
                  setActiveTab("trips");
                }}
                className="px-6 py-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: CUSTOMER BOOKINGS */}
        {activeTab === "bookings" && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="bg-white rounded-3xl border border-neutral-200 p-12 text-center text-sm text-neutral-600">
                No traveller bookings received on your trip packages yet.
              </div>
            ) : (
              bookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-white rounded-2xl border border-neutral-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#EAFBF4] text-[#004F32] text-xs font-extrabold">
                        {b.status}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          b.paymentStatus === "Paid"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {b.paymentStatus}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-black">
                      {b.trip.title}
                    </h3>
                    <p className="text-sm text-neutral-700">
                      Traveller: <strong>{b.user.name}</strong> ({b.user.email})
                      {b.travelerPhone ? ` • ${b.travelerPhone}` : ""}
                    </p>
                    <p className="text-xs text-neutral-600 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#00AA6C]" />
                        Departure: {b.startDate}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#00AA6C]" />
                        {b.guests} Guests
                      </span>
                      {b.paymentTxnRef && (
                        <span>Ref: {b.paymentTxnRef}</span>
                      )}
                    </p>
                    {b.notes && (
                      <p className="text-xs text-neutral-600 italic">
                        Note: &ldquo;{b.notes}&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start md:items-end gap-2">
                    <p className="text-xl font-extrabold text-black">
                      {formatCurrency(b.totalAmount)}
                    </p>
                    {b.status === "Confirmed" && (
                      <button
                        type="button"
                        onClick={() => handleBookingStatus(b.id, "Completed")}
                        className="px-4 py-2 rounded-full bg-black text-white text-xs font-bold hover:bg-neutral-800"
                      >
                        Mark Trip Completed
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "profile" && <ProfileEditor />}
      </div>
    </div>
  );
}
