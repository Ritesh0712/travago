"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Building,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  Compass,
  DollarSign,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Facebook,
  FileCheck,
  FileText,
  Filter,
  Globe,
  Image as ImageIcon,
  IndianRupee,
  Instagram,
  KeyRound,
  Layers,
  Linkedin,
  Lock,
  LogIn,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MoreVertical,
  Package,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Share2,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Star,
  Tag,
  Trash2,
  TrendingUp,
  Twitter,
  Upload,
  UserCheck,
  UserPlus,
  Users,
  Video,
  X,
  XCircle,
  Youtube,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatCurrency } from "@/lib/slots";
import { TripDayItem } from "@/lib/trips";

interface AdminOverviewData {
  stats: {
    usersCount: number;
    creatorsCount: number;
    businessesCount: number;
    campaignsCount: number;
    marketplaceBookingsCount: number;
    productsCount: number;
    tripsCount?: number;
    pendingTripsCount?: number;
    pendingPartnersCount?: number;
    slidesCount?: number;
    totalRevenue: number;
    totalGMV: number;
    platformCommission: number;
    escrowBalance: number;
  };
  platformSettings?: {
    platformName: string;
    commissionRate: number;
    creatorEarningsRate: number;
    escrowWindowHours: number;
    paymentGatewayProvider: string;
    gstin: string;
    headquarters: string;
    supportEmail: string;
    supportPhone: string;
    touristHelpline: string;
    emergencyHelpline: string;
    railwayHelpline?: string;
    footerDescription?: string;
    footerDescriptionHi?: string;
    instagramUrl?: string;
    youtubeUrl?: string;
    twitterUrl?: string;
    linkedinUrl?: string;
    facebookUrl?: string;
    whatsappUrl?: string;
    copyrightText?: string;
    currency: string;
    tripGstRate?: number;
    creatorGstRate?: number;
    topDestinationsMode?: "auto" | "manual";
    topDestinations?: string[];
    trendingSearchItems?: Array<{ name: string; type: string; href: string }>;
    stateOverrides?: Record<
      string,
      { image?: string; hubs?: string; highlight?: string; bestSeason?: string }
    >;
    announcementEnabled?: boolean;
    announcementText?: string;
    announcementTextHi?: string;
    announcementLink?: string;
    maintenanceMode?: boolean;
    maintenanceMessage?: string;
    updatedAt?: string;
  };
  topDestinationsData?: {
    mode: "auto" | "manual";
    manualStates: string[];
    topDestinations: Array<{
      state: string;
      canonicalState: string;
      region: string;
      hubs: string;
      creatorsCount: number;
      tripsCount: number;
      bookingsCount: number;
      campaignsCount: number;
      score: number;
    }>;
    allStateStats: Array<{
      state: string;
      canonicalState: string;
      region: string;
      hubs: string;
      creatorsCount: number;
      tripsCount: number;
      bookingsCount: number;
      campaignsCount: number;
      score: number;
    }>;
  };
  users: Array<{
    id: string;
    name: string;
    email: string;
    phone: string | null;
    profilePhoto: string;
    role: string;
    isVerified?: boolean;
    verifiedAt?: string | null;
    verificationDocType?: string | null;
    verificationDocNumber?: string | null;
    createdAt: string;
    creatorProfile?: { id: string; slug: string; isVerified: boolean } | null;
    businessProfile?: { id: string; companyName: string; isVerified: boolean } | null;
    partnerApplications?: Array<{
      id: string;
      type: string;
      status: string;
      documentType: string;
      documentNumber: string;
      createdAt: string;
    }>;
  }>;
  creators: Array<{
    id: string;
    userId: string;
    slug: string;
    displayName: string;
    primaryCategory: string;
    secondaryCategories: string;
    skills: string;
    city: string;
    state: string;
    startingPrice: number;
    bio: string;
    tagline: string | null;
    profileImage: string;
    coverImage: string;
    instagramHandle: string | null;
    instagramFollowers: number;
    youtubeHandle: string | null;
    youtubeSubscribers: number;
    ratings: number;
    reviewCount: number;
    isVerified: boolean;
    featured: boolean;
    status: string;
    createdAt: string;
    user: { id: string; name: string; email: string; phone: string | null };
    services: Array<{ id: string; title: string; price: number; deliveryDays: number }>;
    _count: { bookings: number; reviews: number; applications: number };
  }>;
  businesses: Array<{
    id: string;
    userId: string;
    companyName: string;
    brandType: string;
    city: string;
    state: string;
    description: string;
    website: string | null;
    logo: string;
    gstin: string | null;
    isVerified: boolean;
    createdAt: string;
    user: { id: string; name: string; email: string; phone: string | null };
    _count: { campaigns: number };
  }>;
  campaigns: Array<{
    id: string;
    businessId: string;
    title: string;
    destination: string;
    state: string;
    description: string;
    categoryRequired: string;
    budget: number;
    travelStartDate: string | null;
    travelEndDate: string | null;
    deliverables: string;
    creatorsRequired: number;
    deadline: string;
    status: string;
    isSponsoredTrip: boolean;
    isBarter: boolean;
    accommodationDetails: string | null;
    mealsIncluded: boolean;
    travelCovered: boolean;
    createdAt: string;
    business: { id: string; companyName: string; brandType: string; city: string; isVerified: boolean };
    _count: { applications: number };
  }>;
  marketplaceBookings: Array<{
    id: string;
    creatorId: string;
    serviceId: string | null;
    clientUserId: string;
    bookingType: string;
    campaignId: string | null;
    title: string;
    location: string;
    startDate: string;
    requirements: string;
    totalAmount: number;
    platformFee: number;
    creatorEarnings: number;
    status: string;
    paymentStatus: string;
    paymentTxnRef: string | null;
    deliverablesUrl: string | null;
    createdAt: string;
    creator: { id: string; displayName: string; primaryCategory: string; profileImage: string; user: { name: string; email: string } };
    client: { id: string; name: string; email: string; phone: string | null };
    service?: { id: string; title: string; price: number } | null;
  }>;
  tripPackages?: Array<{
    id: string;
    title: string;
    originCity: string;
    destination: string;
    state: string;
    durationDays: number;
    price: number;
    maxGroupSize: number;
    pickupPoint: string;
    coverImage: string;
    galleryImages: string[];
    summary: string;
    inclusions: string;
    exclusions: string;
    itinerary: TripDayItem[];
    status: string;
    adminNote: string | null;
    bookingCount?: number;
    planner: { id: string; name: string; email: string };
  }>;
  partnerApplications?: Array<{
    id: string;
    userId: string | null;
    type: string;
    name: string;
    companyOrBrand?: string | null;
    email: string;
    phone: string;
    emergencyContact?: string | null;
    address?: string | null;
    city: string;
    state: string;
    languages: string;
    expertise?: string | null;
    websiteOrSocial?: string | null;
    pricing?: number | null;
    operatorType?: string | null;
    bio: string;
    profilePhoto: string;
    documentType: string;
    documentNumber: string;
    documentImage: string;
    secondaryDocType?: string | null;
    secondaryDocNumber?: string | null;
    secondaryDocImage?: string | null;
    experienceYears: number;
    payoutDetails?: string | null;
    status: string;
    adminNote?: string | null;
    reviewedAt?: string | null;
    createdAt: string;
    user?: {
      id: string;
      name: string;
      email: string;
      phone?: string | null;
      role: string;
      profilePhoto: string;
      isVerified?: boolean;
      verifiedAt?: string | null;
      createdAt?: string;
      creatorProfile?: { id: string; slug: string; displayName: string; isVerified: boolean } | null;
      businessProfile?: { id: string; companyName: string; isVerified: boolean } | null;
    } | null;
  }>;
  products: Array<{
    id: string;
    name: string;
    description: string;
    image: string;
    price: number;
    affiliateLink: string;
    category: string;
  }>;
  heroSlides?: Array<{
    id: string;
    title: string;
    subtitle: string;
    badge: string | null;
    image: string;
    ctaText: string;
    ctaLink: string;
    sortOrder: number;
    isActive: boolean;
    createdAt: string;
  }>;
  coupons?: Array<{
    id: string;
    code: string;
    discountType: string;
    discountValue: number;
    minOrderValue: number;
    maxDiscount: number | null;
    expiryDate: string | null;
    usageLimit: number;
    usedCount: number;
    isActive: boolean;
    createdAt: string;
  }>;
  tripBookings?: Array<{
    id: string;
    startDate: string;
    guests: number;
    totalAmount: number;
    status: string;
    paymentStatus: string;
    paymentTxnRef: string | null;
    travelerPhone: string | null;
    notes: string | null;
    couponCode: string | null;
    discountAmount: number;
    createdAt: string;
    trip: {
      id: string;
      title: string;
      originCity: string;
      destination: string;
      state: string;
      price: number;
      durationDays: number;
    };
    user: {
      id: string;
      name: string;
      email: string;
      phone: string | null;
    };
  }>;
  reviews?: Array<{
    id: string;
    rating: number;
    comment: string;
    createdAt: string;
    user: { id: string; name: string; email: string };
    creator: { id: string; displayName: string; slug: string; city: string };
  }>;
  campaignApplications?: Array<{
    id: string;
    proposedPrice: number;
    pitchMessage: string;
    portfolioLinks: string | null;
    status: string;
    createdAt: string;
    campaign: { id: string; title: string; destination: string; budget: number };
    creator: { id: string; displayName: string; slug: string; city: string };
  }>;
}

type TabType =
  | "overview"
  | "creators"
  | "campaigns"
  | "pitches"
  | "businesses"
  | "trips"
  | "trip-bookings"
  | "marketplace-bookings"
  | "reviews"
  | "users"
  | "partner-applications"
  | "products"
  | "slides"
  | "coupons"
  | "settings";

export default function AdminConsolePage() {
  const { user, refreshUser, logout, loading: authLoading } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<TabType>("overview");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Search queries
  const [searchQuery, setSearchQuery] = useState("");

  // Modal Controls
  const [modalType, setModalType] = useState<
    | null
    | "add-creator"
    | "edit-creator"
    | "add-campaign"
    | "edit-campaign"
    | "add-business"
    | "edit-business"
    | "add-trip"
    | "edit-trip"
    | "add-user"
    | "add-product"
    | "edit-product"
    | "add-slide"
    | "edit-slide"
    | "add-coupon"
    | "edit-settings"
    | "inspect-application"
  >(null);

  // Active item for editing
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [partnerFilterStatus, setPartnerFilterStatus] = useState<
    "All" | "Pending Review" | "Approved" | "Rejected"
  >("All");
  const [adminReviewNote, setAdminReviewNote] = useState("");

  // Product Gear image upload state
  const [productImageUrl, setProductImageUrl] = useState("");
  const [uploadingProductImage, setUploadingProductImage] = useState(false);
  const [gearCategory, setGearCategory] = useState("all");

  // Dynamic Form states
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // Top Destinations Admin control states
  const [destMode, setDestMode] = useState<"auto" | "manual">("auto");
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([]);
  const [savingDestinations, setSavingDestinations] = useState(false);

  // Trending Navbar Search Shortcuts & State Media Overrides
  const [trendingNavItems, setTrendingNavItems] = useState<
    Array<{ name: string; type: string; href: string }>
  >([]);
  const [savingTrending, setSavingTrending] = useState(false);

  const [editStateName, setEditStateName] = useState<string>("Rajasthan");
  const [stateEditImage, setStateEditImage] = useState("");
  const [stateEditHubs, setStateEditHubs] = useState("");
  const [stateEditHighlight, setStateEditHighlight] = useState("");
  const [stateEditSeason, setStateEditSeason] = useState("");
  const [savingStateCard, setSavingStateCard] = useState(false);

  // Announcement Bar, Maintenance Mode & Admin Password controls
  const [annEnabled, setAnnEnabled] = useState(false);
  const [annText, setAnnText] = useState("");
  const [annTextHi, setAnnTextHi] = useState("");
  const [annLink, setAnnLink] = useState("/trips");
  const [maintMode, setMaintMode] = useState(false);
  const [maintMsg, setMaintMsg] = useState("");
  const [savingSiteStatus, setSavingSiteStatus] = useState(false);

  const [currAdminPass, setCurrAdminPass] = useState("");
  const [newAdminPass, setNewAdminPass] = useState("");
  const [changingPass, setChangingPass] = useState(false);

  // Admin Login state for non-admin view (clean blank inputs for production)
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminPasskey, setAdminPasskey] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const handleAdminLogout = async () => {
    try {
      await logout();
      await refreshUser();
      setData(null);
      showToast("Administrator session locked. Logged out.");
    } catch {
      window.location.reload();
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const loadOverview = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setData(json);
        setDestMode(
          json.platformSettings?.topDestinationsMode === "manual" ? "manual" : "auto"
        );
        setSelectedDestinations(
          Array.isArray(json.platformSettings?.topDestinations)
            ? json.platformSettings.topDestinations
            : json.topDestinationsData?.manualStates || []
        );
        setTrendingNavItems(
          Array.isArray(json.platformSettings?.trendingSearchItems)
            ? json.platformSettings.trendingSearchItems
            : []
        );
        const allStats = json.topDestinationsData?.allStateStats || [];
        const initialSt =
          allStats.find((s: any) => s.canonicalState === editStateName) || allStats[0];
        if (initialSt) {
          setEditStateName(initialSt.canonicalState);
          setStateEditImage(initialSt.image || "");
          setStateEditHubs(initialSt.hubs || "");
          setStateEditHighlight(initialSt.highlight || "");
          setStateEditSeason(initialSt.bestSeason || "");
        }
        setAnnEnabled(Boolean(json.platformSettings?.announcementEnabled));
        setAnnText(json.platformSettings?.announcementText || "");
        setAnnTextHi(json.platformSettings?.announcementTextHi || "");
        setAnnLink(json.platformSettings?.announcementLink || "/trips");
        setMaintMode(Boolean(json.platformSettings?.maintenanceMode));
        setMaintMsg(
          json.platformSettings?.maintenanceMessage ||
            "Travago India is undergoing a quick scheduled upgrade. We will be back online shortly!"
        );
      }
    } catch (err) {
      console.error("Failed to load admin overview:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === "admin") {
      loadOverview();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading, loadOverview]);

  useEffect(() => {
    if (!modalType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalType(null);
        setSelectedItem(null);
        setFormError("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalType]);

  // Handle direct admin login
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: adminEmail, password: adminPassword, portalKey: adminPasskey }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Invalid administrator credentials.");
      }
      await refreshUser();
      await loadOverview();
      showToast("Welcome to Travago Admin Master Console!");
    } catch (err: any) {
      setLoginError(err.message || "Invalid administrator credentials.");
    } finally {
      setLoginLoading(false);
    }
  };

  // Generic DELETE helper
  const handleGenericDelete = async (endpoint: string, itemLabel: string) => {
    if (!confirm(`Are you sure you want to permanently delete this ${itemLabel}?`)) return;
    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      if (res.ok) {
        showToast(`${itemLabel} deleted successfully.`);
        await loadOverview();
      } else {
        const err = await res.json();
        alert(err.error || `Failed to delete ${itemLabel}.`);
      }
    } catch (e) {
      alert(`Network error deleting ${itemLabel}.`);
    }
  };

  // ==========================================
  // CREATOR ACTIONS
  // ==========================================
  const toggleCreatorVerified = async (creatorId: string, current: boolean) => {
    try {
      const res = await fetch(`/api/admin/creators/${creatorId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isVerified: !current }),
      });
      if (res.ok) {
        showToast(!current ? "Creator verified with official badge!" : "Verification badge revoked.");
        await loadOverview();
      }
    } catch (e) {
      alert("Failed to update creator verification.");
    }
  };

  const toggleCreatorFeatured = async (creatorId: string, current: boolean) => {
    try {
      const res = await fetch(`/api/admin/creators/${creatorId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !current }),
      });
      if (res.ok) {
        showToast(!current ? "Creator featured on homepage!" : "Removed from featured creators.");
        await loadOverview();
      }
    } catch (e) {
      alert("Failed to update featured status.");
    }
  };

  const handleSaveCreator = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      displayName: formData.get("displayName"),
      email: formData.get("email"),
      primaryCategory: formData.get("primaryCategory"),
      city: formData.get("city"),
      state: formData.get("state"),
      startingPrice: Number(formData.get("startingPrice")),
      bio: formData.get("bio"),
      instagramHandle: formData.get("instagramHandle"),
      instagramFollowers: Number(formData.get("instagramFollowers")),
      isVerified: formData.get("isVerified") === "on",
      featured: formData.get("featured") === "on",
      status: formData.get("status") || "Approved",
    };

    try {
      const isEdit = modalType === "edit-creator";
      const url = isEdit ? `/api/admin/creators/${selectedItem.id}` : "/api/admin/creators";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast(isEdit ? "Creator profile updated successfully!" : "New Creator added to marketplace!");
        setModalType(null);
        await loadOverview();
      } else {
        const err = await res.json();
        setFormError(err.error || "Failed to save creator.");
      }
    } catch (err: any) {
      setFormError(err.message || "Failed to save creator.");
    } finally {
      setFormSubmitting(false);
    }
  };

  // ==========================================
  // CAMPAIGN ACTIONS
  // ==========================================
  const handleSaveCampaign = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      title: formData.get("title"),
      destination: formData.get("destination"),
      state: formData.get("state"),
      categoryRequired: formData.get("categoryRequired"),
      budget: Number(formData.get("budget")),
      deliverables: formData.get("deliverables"),
      deadline: formData.get("deadline"),
      description: formData.get("description"),
      status: formData.get("status") || "Open",
      isSponsoredTrip: formData.get("isSponsoredTrip") === "on",
      isBarter: formData.get("isBarter") === "on",
      accommodationDetails: formData.get("accommodationDetails"),
      businessId: formData.get("businessId"),
    };

    try {
      const isEdit = modalType === "edit-campaign";
      const url = isEdit ? `/api/admin/campaigns/${selectedItem.id}` : "/api/admin/campaigns";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast(isEdit ? "Campaign updated successfully!" : "New campaign published to marketplace!");
        setModalType(null);
        await loadOverview();
      } else {
        const err = await res.json();
        setFormError(err.error || "Failed to save campaign.");
      }
    } catch (err: any) {
      setFormError(err.message || "Failed to save campaign.");
    } finally {
      setFormSubmitting(false);
    }
  };

  // ==========================================
  // BUSINESS ACTIONS
  // ==========================================
  const toggleBusinessVerified = async (businessId: string, current: boolean) => {
    try {
      const res = await fetch(`/api/admin/businesses/${businessId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isVerified: !current }),
      });
      if (res.ok) {
        showToast(!current ? "Brand/Hotel verified!" : "Brand verification removed.");
        await loadOverview();
      }
    } catch (e) {
      alert("Failed to update brand verification.");
    }
  };

  const handleSaveBusiness = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      companyName: formData.get("companyName"),
      brandType: formData.get("brandType"),
      city: formData.get("city"),
      state: formData.get("state"),
      website: formData.get("website"),
      gstin: formData.get("gstin"),
      description: formData.get("description"),
      isVerified: formData.get("isVerified") === "on",
      email: formData.get("email"),
    };

    try {
      const isEdit = modalType === "edit-business";
      const url = isEdit ? `/api/admin/businesses/${selectedItem.id}` : "/api/admin/businesses";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast(isEdit ? "Brand profile updated!" : "New Brand registered!");
        setModalType(null);
        await loadOverview();
      } else {
        const err = await res.json();
        setFormError(err.error || "Failed to save business.");
      }
    } catch (err: any) {
      setFormError(err.message || "Failed to save business.");
    } finally {
      setFormSubmitting(false);
    }
  };

  // ==========================================
  // TRIP ACTIONS
  // ==========================================
  const updateTripStatus = async (tripId: string, status: "Approved" | "Rejected" | "Pending Review") => {
    try {
      const res = await fetch(`/api/admin/trips/${tripId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        showToast(`Trip package marked as ${status}!`);
        await loadOverview();
      }
    } catch (e) {
      alert("Failed to update trip status.");
    }
  };

  const handleSaveTrip = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      title: formData.get("title"),
      destination: formData.get("destination"),
      state: formData.get("state"),
      originCity: formData.get("originCity"),
      durationDays: Number(formData.get("durationDays")),
      price: Number(formData.get("price")),
      pickupPoint: formData.get("pickupPoint"),
      summary: formData.get("summary"),
      coverImage: formData.get("coverImage"),
      inclusions: formData.get("inclusions"),
      exclusions: formData.get("exclusions"),
      status: formData.get("status") || "Approved",
    };

    try {
      const isEdit = modalType === "edit-trip";
      const url = isEdit ? `/api/admin/trips/${selectedItem.id}` : "/api/admin/trips";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast(isEdit ? "Trip package updated!" : "New Curated Trip Package created!");
        setModalType(null);
        await loadOverview();
      } else {
        const err = await res.json();
        setFormError(err.error || "Failed to save trip.");
      }
    } catch (err: any) {
      setFormError(err.message || "Failed to save trip.");
    } finally {
      setFormSubmitting(false);
    }
  };

  // ==========================================
  // MARKETPLACE BOOKING / ESCROW ACTIONS
  // ==========================================
  const updateMarketplaceBooking = async (
    bookingId: string,
    updates: { status?: string; paymentStatus?: string }
  ) => {
    try {
      const res = await fetch(`/api/admin/marketplace-bookings/${bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        showToast("Booking & Escrow status updated successfully!");
        await loadOverview();
      } else {
        const err = await res.json();
        alert(err.error || "Failed to update booking.");
      }
    } catch (e) {
      alert("Network error updating booking.");
    }
  };

  // ==========================================
  // USER ACTIONS
  // ==========================================
  const handleSaveUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      role: formData.get("role"),
      password: formData.get("password") || "travago123",
    };

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast("New user account created successfully!");
        setModalType(null);
        await loadOverview();
      } else {
        const err = await res.json();
        setFormError(err.error || "Failed to create user.");
      }
    } catch (err: any) {
      setFormError(err.message || "Failed to create user.");
    } finally {
      setFormSubmitting(false);
    }
  };

  const updateUserRole = async (userId: string, role: string) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      if (res.ok) {
        showToast(`User role updated to ${role}!`);
        await loadOverview();
      }
    } catch (e) {
      alert("Failed to update user role.");
    }
  };

  // ==========================================
  // SHOP PRODUCT ACTIONS & IMAGE UPLOAD
  // ==========================================
  const handleProductImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingProductImage(true);
    setFormError("");
    try {
      const data = new FormData();
      data.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Failed to upload image.");
      }
      setProductImageUrl(json.url);
      showToast("Gear image uploaded successfully!");
    } catch (err: any) {
      setFormError(err.message || "Failed to upload image.");
    } finally {
      setUploadingProductImage(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      category: formData.get("category"),
      price: Number(formData.get("price")),
      affiliateLink: formData.get("affiliateLink"),
      image: productImageUrl || formData.get("image") || "/images/product-default.svg",
      description: formData.get("description"),
    };

    try {
      const isEdit = modalType === "edit-product";
      const url = isEdit ? `/api/admin/products/${selectedItem.id}` : "/api/admin/products";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast(isEdit ? "Product updated in Shop!" : "New product added to Shop!");
        setModalType(null);
        setProductImageUrl("");
        await loadOverview();
      } else {
        const err = await res.json();
        setFormError(err.error || "Failed to save product.");
      }
    } catch (err: any) {
      setFormError(err.message || "Failed to save product.");
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleSaveCoupon = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      code: String(formData.get("code") || "").toUpperCase().trim(),
      discountType: formData.get("discountType"),
      discountValue: Number(formData.get("discountValue")),
      minOrderValue: Number(formData.get("minOrderValue") || 0),
      maxDiscount: formData.get("maxDiscount") ? Number(formData.get("maxDiscount")) : null,
      expiryDate: formData.get("expiryDate") || null,
      usageLimit: Number(formData.get("usageLimit") || 100),
      isActive: true,
    };

    try {
      const res = await fetch("/api/admin/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast(`Promo code ${payload.code} created!`);
        setModalType(null);
        await loadOverview();
      } else {
        const err = await res.json();
        setFormError(err.error || "Failed to create coupon.");
      }
    } catch (err: any) {
      setFormError(err.message || "Failed to create coupon.");
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleToggleCoupon = async (id: string, currentStatus: boolean) => {
    try {
      const res = await fetch(`/api/admin/coupons/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !currentStatus }),
      });
      if (res.ok) {
        showToast("Coupon status updated!");
        await loadOverview();
      } else {
        const err = await res.json();
        showToast(err.error || "Failed to update status");
      }
    } catch (err: any) {
      showToast(err.message || "Failed to update status");
    }
  };

  // ==========================================
  // PLATFORM PARAMETERS & SETTINGS ACTIONS
  // ==========================================
  const handleSaveSettings = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      commissionRate: Number(formData.get("commissionRate")),
      tripGstRate: Number(formData.get("tripGstRate")),
      creatorGstRate: Number(formData.get("creatorGstRate")),
      escrowWindowHours: Number(formData.get("escrowWindowHours")),
      paymentGatewayProvider: formData.get("paymentGatewayProvider"),
      platformName: formData.get("platformName"),
      gstin: formData.get("gstin"),
      headquarters: formData.get("headquarters"),
      supportEmail: formData.get("supportEmail"),
      supportPhone: formData.get("supportPhone"),
      touristHelpline: formData.get("touristHelpline"),
      emergencyHelpline: formData.get("emergencyHelpline"),
      railwayHelpline: formData.get("railwayHelpline"),
      footerDescription: formData.get("footerDescription"),
      footerDescriptionHi: formData.get("footerDescriptionHi"),
      instagramUrl: formData.get("instagramUrl"),
      youtubeUrl: formData.get("youtubeUrl"),
      twitterUrl: formData.get("twitterUrl"),
      linkedinUrl: formData.get("linkedinUrl"),
      facebookUrl: formData.get("facebookUrl"),
      whatsappUrl: formData.get("whatsappUrl"),
      copyrightText: formData.get("copyrightText"),
    };

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const resJson = await res.json();
      if (res.ok) {
        showToast("Platform parameters and settings updated!");
        setModalType(null);
        window.dispatchEvent(new Event("travago-settings-updated"));
        await loadOverview();
      } else {
        setFormError(resJson.error || "Failed to update platform settings.");
      }
    } catch (err: any) {
      setFormError(err.message || "Failed to update platform settings.");
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleSaveTopDestinations = async () => {
    setSavingDestinations(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topDestinationsMode: destMode,
          topDestinations: selectedDestinations,
        }),
      });
      if (res.ok) {
        showToast(
          isHi
            ? "टॉप डेस्टिनेशंस सेटिंग सेव हो गई!"
            : "Top Destinations saved for Homepage & Footer!"
        );
        window.dispatchEvent(new Event("travago-settings-updated"));
        await loadOverview();
      } else {
        const err = await res.json();
        showToast(err.error || "Failed to update Top Destinations.");
      }
    } catch {
      showToast("Network error while saving Top Destinations.");
    } finally {
      setSavingDestinations(false);
    }
  };

  const handleSaveTrendingShortcuts = async () => {
    setSavingTrending(true);
    try {
      const cleaned = trendingNavItems
        .filter((i) => i.name.trim() && i.href.trim())
        .map((i) => ({
          name: i.name.trim(),
          type: i.type.trim() || "Destination",
          href: i.href.trim(),
        }));
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trendingSearchItems: cleaned }),
      });
      if (res.ok) {
        showToast("Navbar Trending Search shortcuts saved!");
        window.dispatchEvent(new Event("travago-settings-updated"));
        await loadOverview();
      } else {
        showToast("Failed to save trending shortcuts.");
      }
    } catch {
      showToast("Error saving trending shortcuts.");
    } finally {
      setSavingTrending(false);
    }
  };

  const handleSelectEditState = (stateKey: string) => {
    setEditStateName(stateKey);
    const found = data?.topDestinationsData?.allStateStats?.find(
      (s: any) => s.canonicalState === stateKey
    ) as any;
    if (found) {
      setStateEditImage(found.image || "");
      setStateEditHubs(found.hubs || "");
      setStateEditHighlight(found.highlight || "");
      setStateEditSeason(found.bestSeason || "");
    }
  };

  const handleSaveStateOverride = async (resetToDefault = false) => {
    if (!editStateName) return;
    setSavingStateCard(true);
    try {
      const existingOverrides = { ...(data?.platformSettings?.stateOverrides || {}) };
      if (resetToDefault) {
        delete existingOverrides[editStateName];
      } else {
        existingOverrides[editStateName] = {
          image: stateEditImage.trim(),
          hubs: stateEditHubs.trim(),
          highlight: stateEditHighlight.trim(),
          bestSeason: stateEditSeason.trim(),
        };
      }
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stateOverrides: existingOverrides }),
      });
      if (res.ok) {
        showToast(
          resetToDefault
            ? `${editStateName} restored to default!`
            : `${editStateName} card updated for Homepage, Footer & Map!`
        );
        window.dispatchEvent(new Event("travago-settings-updated"));
        await loadOverview();
      } else {
        showToast("Failed to update state destination card.");
      }
    } catch {
      showToast("Error updating state destination card.");
    } finally {
      setSavingStateCard(false);
    }
  };

  const handleSaveSiteStatus = async (overrides?: {
    announcementEnabled?: boolean;
    maintenanceMode?: boolean;
  }) => {
    setSavingSiteStatus(true);
    const nextAnn =
      overrides?.announcementEnabled !== undefined
        ? overrides.announcementEnabled
        : annEnabled;
    const nextMaint =
      overrides?.maintenanceMode !== undefined
        ? overrides.maintenanceMode
        : maintMode;

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          announcementEnabled: nextAnn,
          announcementText: annText.trim(),
          announcementTextHi: annTextHi.trim(),
          announcementLink: annLink.trim() || "/trips",
          maintenanceMode: nextMaint,
          maintenanceMessage: maintMsg.trim(),
        }),
      });
      if (res.ok) {
        if (overrides?.maintenanceMode !== undefined) {
          showToast(
            nextMaint
              ? "Maintenance Mode ENABLED for public visitors!"
              : "Maintenance Mode DISABLED — site is live for everyone!"
          );
        } else if (overrides?.announcementEnabled !== undefined) {
          showToast(
            nextAnn
              ? "Announcement Strip is now LIVE!"
              : "Announcement Strip turned OFF."
          );
        } else {
          showToast("Sitewide announcement & maintenance settings updated!");
        }
        window.dispatchEvent(new Event("travago-settings-updated"));
        await loadOverview();
      } else {
        showToast("Failed to save site banner & maintenance settings.");
      }
    } catch {
      showToast("Network error saving site status.");
    } finally {
      setSavingSiteStatus(false);
    }
  };

  const handleChangeAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currAdminPass || newAdminPass.length < 8) {
      showToast("Enter current password and a new password of 8+ chars.");
      return;
    }
    setChangingPass(true);
    try {
      const res = await fetch("/api/admin/security/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: currAdminPass,
          newPassword: newAdminPass,
        }),
      });
      const json = await res.json();
      if (res.ok) {
        setCurrAdminPass("");
        setNewAdminPass("");
        showToast("Master Admin password updated securely!");
      } else {
        showToast(json.error || "Failed to update password.");
      }
    } catch {
      showToast("Network error updating password.");
    } finally {
      setChangingPass(false);
    }
  };

  const handleUpdateTripBooking = async (
    id: string,
    updates: { status?: string; paymentStatus?: string }
  ) => {
    try {
      const res = await fetch(`/api/admin/trip-bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        showToast("Trip booking updated!");
        await loadOverview();
      } else {
        showToast("Failed to update trip booking.");
      }
    } catch {
      showToast("Error updating trip booking.");
    }
  };

  const handleUpdateCampaignApp = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/campaign-applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        showToast(`Application marked as ${status}.`);
        await loadOverview();
      } else {
        showToast("Failed to update campaign application.");
      }
    } catch {
      showToast("Error updating campaign application.");
    }
  };

  const exportCsvFile = (
    filename: string,
    headers: string[],
    rows: Array<Array<string | number | null | undefined>>
  ) => {
    const escapeCell = (val: string | number | null | undefined) => {
      const s = String(val ?? "").replace(/"/g, '""');
      return `"${s}"`;
    };
    const csvContent =
      "\uFEFF" +
      [headers.map(escapeCell).join(","), ...rows.map((r) => r.map(escapeCell).join(","))].join(
        "\n"
      );
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filename}`);
  };

  const toggleAdminDestination = (stateName: string) => {
    setSelectedDestinations((prev) => {
      if (prev.includes(stateName)) {
        return prev.filter((s) => s !== stateName);
      }
      if (prev.length >= 10) {
        showToast("You can select up to 10 Top Destinations.");
        return prev;
      }
      return [...prev, stateName];
    });
  };

  const moveAdminDestination = (index: number, direction: -1 | 1) => {
    setSelectedDestinations((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[target];
      copy[target] = temp;
      return copy;
    });
  };

  // ==========================================
  // HERO SLIDE ACTIONS
  // ==========================================
  const handleSaveSlide = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormError("");
    const formData = new FormData(e.currentTarget);
    const payload = {
      title: formData.get("title"),
      subtitle: formData.get("subtitle"),
      badge: formData.get("badge"),
      image: formData.get("image"),
      ctaText: formData.get("ctaText"),
      ctaLink: formData.get("ctaLink"),
      sortOrder: Number(formData.get("sortOrder")) || 0,
    };

    try {
      const isEdit = modalType === "edit-slide";
      const url = isEdit ? `/api/admin/slides/${selectedItem.id}` : "/api/admin/slides";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast(isEdit ? "Hero Slide updated!" : "New Hero Slide published!");
        setModalType(null);
        await loadOverview();
      } else {
        const err = await res.json();
        setFormError(err.error || "Failed to save slide.");
      }
    } catch (err: any) {
      setFormError(err.message || "Failed to save slide.");
    } finally {
      setFormSubmitting(false);
    }
  };

  const toggleSlideActive = async (slideId: string, current: boolean) => {
    try {
      const res = await fetch(`/api/admin/slides/${slideId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !current }),
      });
      if (res.ok) {
        showToast(!current ? "Hero slide activated!" : "Hero slide deactivated.");
        await loadOverview();
      }
    } catch (e) {
      alert("Failed to toggle slide.");
    }
  };

  // ==========================================
  // PARTNER & USER VERIFICATION REVIEW
  // ==========================================
  const reviewPartnerApp = async (
    appId: string,
    status: "Approved" | "Rejected" | "Pending Review",
    adminNote?: string
  ) => {
    try {
      const res = await fetch(`/api/admin/partner-applications/${appId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          ...(adminNote !== undefined ? { adminNote } : {}),
        }),
      });
      if (res.ok) {
        const resData = await res.json();
        showToast(`Verification request marked ${status}!`);
        if (modalType === "inspect-application" && resData.application) {
          setSelectedItem(resData.application);
        }
        await loadOverview();
      } else {
        const err = await res.json().catch(() => ({}));
        alert(err.error || "Failed to review verification request.");
      }
    } catch {
      alert("Failed to review verification request.");
    }
  };

  // ==========================================
  // RENDER: LOADING STATE
  // ==========================================
  if (authLoading || (loading && !data)) {
    return (
      <div className="min-h-screen bg-[#FDFCF7] flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 rounded-full border-4 border-[#00AA6C] border-t-transparent animate-spin mb-4" />
        <p className="text-sm font-bold text-neutral-700 animate-pulse">
          Connecting to Travago Admin Security Node...
        </p>
      </div>
    );
  }

  // ==========================================
  // RENDER: NOT ADMIN (SECURE GATEWAY PORTAL)
  // ==========================================
  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#00130A] flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden text-white">
        {/* Glow Effects */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00AA6C]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 right-1/4 w-[400px] h-[400px] bg-[#34E0A1]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-md w-full bg-[#032014]/90 backdrop-blur-xl border border-[#00AA6C]/30 rounded-3xl p-8 shadow-2xl relative z-10 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-[#002D1E] border border-[#00AA6C]/40 text-[#34E0A1] flex items-center justify-center mx-auto shadow-lg">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#34E0A1]/10 border border-[#34E0A1]/20 text-[#34E0A1] text-[11px] font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#34E0A1] animate-pulse" />
              Secure Gateway • 256-Bit SSL
            </div>
            <h1 className="text-2xl font-black text-white font-display pt-1">
              Travago Admin Central
            </h1>
            <p className="text-xs text-neutral-400">
              Restricted Operations Console & Marketplace Control Node
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleAdminLogin} autoComplete="off" className="space-y-4 text-xs">
            <div>
              <label className="block font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Administrator Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  name="admin_portal_email"
                  autoComplete="off"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@travago.in"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black/60 border border-neutral-700 text-white text-xs font-medium focus:ring-2 focus:ring-[#00AA6C] focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Master Security Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="admin_portal_pass"
                  autoComplete="new-password"
                  required
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-black/60 border border-neutral-700 text-white text-xs font-medium focus:ring-2 focus:ring-[#00AA6C] focus:border-transparent outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-neutral-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Admin Portal Passkey
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  name="admin_portal_key"
                  autoComplete="new-password"
                  required
                  value={adminPasskey}
                  onChange={(e) => setAdminPasskey(e.target.value)}
                  placeholder="Enter portal security passkey"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black/60 border border-neutral-700 text-[#34E0A1] text-xs font-mono font-bold focus:ring-2 focus:ring-[#00AA6C] focus:border-transparent outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3 rounded-xl bg-[#00AA6C] hover:bg-[#34E0A1] text-black font-black text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              {loginLoading ? "Verifying Credentials..." : "Authenticate & Enter Console"}
            </button>
          </form>

          <div className="pt-3 border-t border-neutral-800/80 text-center">
            <Link href="/" className="text-xs text-neutral-400 hover:text-white font-medium transition-colors">
              ← Return to Travago Public Site
            </Link>
          </div>
        </div>

        <p className="text-[11px] text-neutral-600 mt-6 text-center">
          Travago India Technologies Pvt Ltd • Authorized Personnel Only
        </p>
      </div>
    );
  }

  // Fallback if data is not loaded
  if (!data) return null;

  // Search Filtering helpers
  const q = searchQuery.toLowerCase().trim();
  const filteredCreators = data.creators.filter(
    (c) =>
      !q ||
      c.displayName.toLowerCase().includes(q) ||
      c.primaryCategory.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.state.toLowerCase().includes(q)
  );

  const filteredCampaigns = data.campaigns.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.destination.toLowerCase().includes(q) ||
      c.business.companyName.toLowerCase().includes(q) ||
      c.categoryRequired.toLowerCase().includes(q)
  );

  const filteredBusinesses = data.businesses.filter(
    (b) =>
      !q ||
      b.companyName.toLowerCase().includes(q) ||
      b.brandType.toLowerCase().includes(q) ||
      b.city.toLowerCase().includes(q)
  );

  const filteredTrips = (data.tripPackages || []).filter(
    (t) =>
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.destination.toLowerCase().includes(q) ||
      t.planner.name.toLowerCase().includes(q)
  );

  const filteredBookings = data.marketplaceBookings.filter(
    (b) =>
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.creator.displayName.toLowerCase().includes(q) ||
      b.client.name.toLowerCase().includes(q) ||
      b.status.toLowerCase().includes(q) ||
      b.paymentStatus.toLowerCase().includes(q)
  );

  const filteredTripBookings = (data.tripBookings || []).filter(
    (b) =>
      !q ||
      b.trip.title.toLowerCase().includes(q) ||
      b.trip.destination.toLowerCase().includes(q) ||
      b.user.name.toLowerCase().includes(q) ||
      b.user.email.toLowerCase().includes(q) ||
      (b.paymentTxnRef && b.paymentTxnRef.toLowerCase().includes(q)) ||
      b.status.toLowerCase().includes(q) ||
      b.paymentStatus.toLowerCase().includes(q)
  );

  const filteredReviews = (data.reviews || []).filter(
    (r) =>
      !q ||
      r.creator.displayName.toLowerCase().includes(q) ||
      r.user.name.toLowerCase().includes(q) ||
      r.comment.toLowerCase().includes(q)
  );

  const filteredApplications = (data.campaignApplications || []).filter(
    (a) =>
      !q ||
      a.campaign.title.toLowerCase().includes(q) ||
      a.creator.displayName.toLowerCase().includes(q) ||
      a.pitchMessage.toLowerCase().includes(q) ||
      a.status.toLowerCase().includes(q)
  );

  const filteredUsers = data.users.filter(
    (u) =>
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.phone && u.phone.includes(q)) ||
      u.role.toLowerCase().includes(q)
  );

  const filteredPartnerApps = (data.partnerApplications || []).filter((app) => {
    const matchesStatus =
      partnerFilterStatus === "All" || app.status === partnerFilterStatus;
    const matchesQuery =
      !q ||
      app.name.toLowerCase().includes(q) ||
      (app.companyOrBrand || "").toLowerCase().includes(q) ||
      app.email.toLowerCase().includes(q) ||
      app.phone.toLowerCase().includes(q) ||
      app.city.toLowerCase().includes(q) ||
      app.state.toLowerCase().includes(q) ||
      app.documentType.toLowerCase().includes(q) ||
      app.documentNumber.toLowerCase().includes(q) ||
      app.type.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const filteredProducts = data.products.filter(
    (p) => {
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q));
      const cat = p.category.toLowerCase();
      let matchesCat = gearCategory === "all";
      if (gearCategory === "Bags") {
        matchesCat = ["bags", "backpacks", "luggage"].some((c) => cat.includes(c));
      } else if (gearCategory === "Footwear") {
        matchesCat = ["footwear", "shoes", "boots"].some((c) => cat.includes(c));
      } else if (gearCategory === "Electronics") {
        matchesCat = ["electronics", "power", "tech"].some((c) => cat.includes(c));
      } else if (gearCategory === "Apparel") {
        matchesCat = ["apparel", "jackets", "clothing"].some((c) => cat.includes(c));
      } else if (gearCategory === "Accessories") {
        matchesCat = ["accessories", "gear", "essentials"].some((c) => cat.includes(c));
      } else if (gearCategory !== "all") {
        matchesCat = cat === gearCategory.toLowerCase();
      }
      return matchesQ && matchesCat;
    }
  );

  return (
    <div className="min-h-screen bg-[#FDFCF7] pb-24 text-neutral-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#002D1E] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-[#34E0A1]/40 animate-fade-in-up">
          <CheckCircle2 className="w-5 h-5 text-[#34E0A1]" />
          <span className="text-sm font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Admin Top Sticky Bar */}
      <div className="bg-[#002D1E] text-white border-b border-[#00422B] px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#00AA6C] flex items-center justify-center font-black text-black text-lg shadow-sm">
              T
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-black tracking-tight font-display">
                  Travago Admin Central
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#34E0A1]/20 text-[#34E0A1] text-[10px] font-black uppercase tracking-wider">
                  Operations v2.5
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-medium">
                Signed in as Master Admin ({user.email})
              </p>
            </div>
          </div>

          {/* Quick Refresh & Site Link */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                loadOverview();
                showToast("Data refreshed!");
              }}
              className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-[#34E0A1]" : ""}`} />
              {isHi ? "रिफ्रेश" : "Refresh"}
            </button>
            <Link
              href="/"
              target="_blank"
              className="px-3.5 py-1.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs transition-all flex items-center gap-1.5 shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {isHi ? "लाइव साइट" : "Live Site"}
            </Link>
            <button
              onClick={handleAdminLogout}
              className="px-3.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm"
              title="Lock Administrator Console & Sign Out"
            >
              <Lock className="w-3.5 h-3.5 text-rose-400" />
              {isHi ? "कंसोल लॉक करें" : "Lock Console"}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* ========================================== */}
        {/* TOP STATS CARDS GRID (CLICKABLE TO TABS) */}
        {/* ========================================== */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {/* 1. Total GMV */}
          <div
            onClick={() => {
              setTab("marketplace-bookings");
              setSearchQuery("");
            }}
            role="button"
            tabIndex={0}
            className={`bg-white rounded-2xl p-4 border transition-all duration-200 cursor-pointer group hover:-translate-y-0.5 hover:shadow-md ${
              tab === "marketplace-bookings"
                ? "border-[#00AA6C] ring-2 ring-[#00AA6C]/20 shadow-sm"
                : "border-neutral-200/80 hover:border-[#00AA6C]/60 shadow-xs"
            } flex flex-col justify-between`}
            title="Click to view Bookings & Escrow Ledger"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                <IndianRupee className="w-3.5 h-3.5 text-[#00AA6C]" /> {isHi ? "कुल GMV" : "Total GMV"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-[#00AA6C] transition-colors" />
            </div>
            <div className="mt-2">
              <p className="text-xl font-black text-black font-display">
                {formatCurrency(data.stats.totalGMV || data.stats.totalRevenue)}
              </p>
              <div className="flex items-center justify-between mt-0.5">
                <p className="text-[10px] text-neutral-500">{isHi ? "यात्राएं + मार्केटप्लेस" : "Trips + Marketplace"}</p>
                <span className="text-[9px] font-bold text-[#00AA6C] group-hover:underline">{isHi ? "देखें →" : "View →"}</span>
              </div>
            </div>
          </div>

          {/* 2. Platform (10%) */}
          <div
            onClick={() => {
              setTab("marketplace-bookings");
              setSearchQuery("");
            }}
            role="button"
            tabIndex={0}
            className={`bg-[#EAFBF4] rounded-2xl p-4 border transition-all duration-200 cursor-pointer group hover:-translate-y-0.5 hover:shadow-md ${
              tab === "marketplace-bookings"
                ? "border-[#00AA6C] ring-2 ring-[#00AA6C]/30 shadow-sm"
                : "border-[#00AA6C]/30 hover:border-[#00AA6C] shadow-xs"
            } flex flex-col justify-between`}
            title="Click to view Platform Commission Breakdown"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#004F32] flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#00AA6C]" /> {isHi ? `प्लेटफॉर्म (${data.platformSettings?.commissionRate ?? 10}%)` : `Platform (${data.platformSettings?.commissionRate ?? 10}%)`}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#00AA6C]/40 group-hover:text-[#00AA6C] transition-colors" />
            </div>
            <div className="mt-2">
              <p className="text-xl font-black text-[#004F32] font-display">
                {formatCurrency(data.stats.platformCommission || Math.round(data.stats.totalRevenue * 0.1))}
              </p>
              <div className="flex items-center justify-between mt-0.5">
                <p className="text-[10px] text-[#006B43]">{isHi ? "शुद्ध प्लेटफॉर्म शुल्क" : "Platform Net Fee"}</p>
                <span className="text-[9px] font-bold text-[#004F32] group-hover:underline">{isHi ? "देखें →" : "View →"}</span>
              </div>
            </div>
          </div>

          {/* 3. Escrow Funds */}
          <div
            onClick={() => {
              setTab("marketplace-bookings");
              setSearchQuery("");
            }}
            role="button"
            tabIndex={0}
            className={`bg-amber-50/70 rounded-2xl p-4 border transition-all duration-200 cursor-pointer group hover:-translate-y-0.5 hover:shadow-md ${
              tab === "marketplace-bookings"
                ? "border-amber-500 ring-2 ring-amber-500/20 shadow-sm"
                : "border-amber-200/80 hover:border-amber-500 shadow-xs"
            } flex flex-col justify-between`}
            title="Click to view Escrow Payouts & Releases"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-600" /> {isHi ? "एस्क्रो फंड्स" : "Escrow Funds"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 group-hover:text-amber-700 transition-colors" />
            </div>
            <div className="mt-2">
              <p className="text-xl font-black text-amber-900 font-display">
                {formatCurrency(data.stats.escrowBalance || 0)}
              </p>
              <div className="flex items-center justify-between mt-0.5">
                <p className="text-[10px] text-amber-700">{isHi ? "सुरक्षित पेआउट्स" : "Secured Payouts"}</p>
                <span className="text-[9px] font-bold text-amber-800 group-hover:underline">{isHi ? "देखें →" : "View →"}</span>
              </div>
            </div>
          </div>

          {/* 4. Creators */}
          <div
            onClick={() => {
              setTab("creators");
              setSearchQuery("");
            }}
            role="button"
            tabIndex={0}
            className={`bg-white rounded-2xl p-4 border transition-all duration-200 cursor-pointer group hover:-translate-y-0.5 hover:shadow-md ${
              tab === "creators"
                ? "border-[#00AA6C] ring-2 ring-[#00AA6C]/20 shadow-sm"
                : "border-neutral-200/80 hover:border-[#00AA6C]/60 shadow-xs"
            } flex flex-col justify-between`}
            title="Click to view All Travel Creators"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-[#00AA6C]" /> {isHi ? "क्रिएटर्स" : "Creators"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-[#00AA6C] transition-colors" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <p className="text-xl font-black text-black font-display">
                {data.creators.length}
              </p>
              <span className="text-[10px] font-bold text-[#00AA6C] bg-[#EAFBF4] px-1.5 py-0.5 rounded-md">
                {data.creators.filter((c) => c.isVerified).length} {isHi ? "सत्यापित" : "Verified"}
              </span>
            </div>
            <p className="text-[9px] font-bold text-[#00AA6C] mt-1 group-hover:underline">{isHi ? "क्रिएटर्स प्रबंधित करें →" : "Manage Creators →"}</p>
          </div>

          {/* 5. Campaigns */}
          <div
            onClick={() => {
              setTab("campaigns");
              setSearchQuery("");
            }}
            role="button"
            tabIndex={0}
            className={`bg-white rounded-2xl p-4 border transition-all duration-200 cursor-pointer group hover:-translate-y-0.5 hover:shadow-md ${
              tab === "campaigns"
                ? "border-[#00AA6C] ring-2 ring-[#00AA6C]/20 shadow-sm"
                : "border-neutral-200/80 hover:border-[#00AA6C]/60 shadow-xs"
            } flex flex-col justify-between`}
            title="Click to view Commercial Campaigns"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                <Megaphone className="w-3.5 h-3.5 text-[#00AA6C]" /> {isHi ? "अभियान" : "Campaigns"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-[#00AA6C] transition-colors" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <p className="text-xl font-black text-black font-display">
                {data.campaigns.length}
              </p>
              <span className="text-[10px] font-bold text-neutral-600 bg-neutral-100 px-1.5 py-0.5 rounded-md">
                {data.businesses.length} {isHi ? "ब्रांड्स" : "Brands"}
              </span>
            </div>
            <p className="text-[9px] font-bold text-[#00AA6C] mt-1 group-hover:underline">{isHi ? "अभियान प्रबंधित करें →" : "Manage Campaigns →"}</p>
          </div>

          {/* 6. Total Users */}
          <div
            onClick={() => {
              setTab("users");
              setSearchQuery("");
            }}
            role="button"
            tabIndex={0}
            className={`bg-white rounded-2xl p-4 border transition-all duration-200 cursor-pointer group hover:-translate-y-0.5 hover:shadow-md ${
              tab === "users"
                ? "border-[#00AA6C] ring-2 ring-[#00AA6C]/20 shadow-sm"
                : "border-neutral-200/80 hover:border-[#00AA6C]/60 shadow-xs"
            } flex flex-col justify-between`}
            title="Click to view Users & Roles Management"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#00AA6C]" /> {isHi ? "कुल यूजर्स" : "Total Users"}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-[#00AA6C] transition-colors" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <p className="text-xl font-black text-black font-display">
                {data.users.length}
              </p>
              {(data.stats.pendingPartnersCount ?? 0) > 0 ? (
                <span className="text-[10px] font-extrabold text-amber-900 bg-amber-200 px-1.5 py-0.5 rounded-md">
                  {data.stats.pendingPartnersCount} {isHi ? "लंबित" : "IDs Pending"}
                </span>
              ) : (
                <span className="text-[10px] font-bold text-neutral-400">{isHi ? "सभी सक्रिय" : "All Active"}</span>
              )}
            </div>
            <p className="text-[9px] font-bold text-[#00AA6C] mt-1 group-hover:underline">{isHi ? "यूजर्स प्रबंधित करें →" : "Manage Users →"}</p>
          </div>
        </div>

        {/* ========================================== */}
        {/* CLEAN CATEGORIZED NAVIGATION TABS */}
        {/* ========================================== */}
        <div className="bg-white rounded-2xl border border-neutral-200/90 p-2 shadow-2xs flex flex-wrap items-center gap-1">
          {[
            { id: "overview", label: isHi ? "अवलोकन" : "Overview", icon: Activity, count: null },
            { id: "trip-bookings", label: isHi ? "यात्रा बुकिंग" : "Trip Bookings", icon: Calendar, count: (data.tripBookings || []).length },
            { id: "marketplace-bookings", label: isHi ? "क्रिएटर एस्क्रो" : "Hire & Escrow", icon: IndianRupee, count: data.marketplaceBookings.length },
            { id: "creators", label: isHi ? "क्रिएटर्स" : "Creators", icon: Camera, count: data.creators.length },
            { id: "trips", label: isHi ? "यात्रा पैकेज" : "Trips", icon: Compass, count: (data.tripPackages || []).length },
            { id: "campaigns", label: isHi ? "अभियान" : "Campaigns", icon: Megaphone, count: data.campaigns.length },
            { id: "pitches", label: isHi ? "पिच / आवेदन" : "Pitches", icon: FileText, count: (data.campaignApplications || []).length },
            { id: "businesses", label: isHi ? "ब्रांड व होटल" : "Brands", icon: Building, count: data.businesses.length },
            { id: "reviews", label: isHi ? "समीक्षाएं" : "Reviews", icon: Star, count: (data.reviews || []).length },
            { id: "partner-applications", label: isHi ? "आईडी सत्यापन" : "ID Verify", icon: FileCheck, count: data.stats.pendingPartnersCount || null },
            { id: "users", label: isHi ? "यूजर्स" : "Users", icon: Users, count: data.users.length },
            { id: "products", label: isHi ? "शॉप गियर" : "Gear", icon: ShoppingBag, count: data.products.length },
            { id: "slides", label: isHi ? "हीरो बैनर" : "Banners", icon: Sliders, count: (data.heroSlides || []).length },
            { id: "coupons", label: isHi ? "कूपन" : "Coupons", icon: Tag, count: (data.coupons || []).length },
            { id: "settings", label: isHi ? "सेटिंग्स व सुरक्षा" : "Settings & Security", icon: Settings, count: null },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id as TabType);
                  setSearchQuery("");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? "bg-[#002D1E] text-white shadow-2xs"
                    : "text-neutral-600 hover:text-black hover:bg-neutral-100/80"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#34E0A1]" : "text-neutral-400"}`} />
                <span>{item.label}</span>
                {item.count !== null && item.count !== undefined && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                      isActive ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ========================================== */}
        {/* SEARCH & ACTIONS TOOLBAR (For data tabs) */}
        {/* ========================================== */}
        {tab !== "overview" && tab !== "settings" && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={`Search ${tab}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-neutral-200 bg-white text-xs font-medium focus:ring-2 focus:ring-[#00AA6C] focus:border-transparent outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {tab === "creators" && (
                <button
                  onClick={() => {
                    setSelectedItem(null);
                    setModalType("add-creator");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Plus className="w-4 h-4" /> Add New Creator
                </button>
              )}

              {tab === "campaigns" && (
                <button
                  onClick={() => {
                    setSelectedItem(null);
                    setModalType("add-campaign");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Plus className="w-4 h-4" /> Post New Campaign
                </button>
              )}

              {tab === "businesses" && (
                <button
                  onClick={() => {
                    setSelectedItem(null);
                    setModalType("add-business");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Plus className="w-4 h-4" /> Add New Brand / Hotel
                </button>
              )}

              {tab === "trips" && (
                <button
                  onClick={() => {
                    setSelectedItem(null);
                    setModalType("add-trip");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Plus className="w-4 h-4" /> Create Curated Trip
                </button>
              )}

              {tab === "users" && (
                <button
                  onClick={() => {
                    setSelectedItem(null);
                    setModalType("add-user");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <UserPlus className="w-4 h-4" /> Add User Account
                </button>
              )}

              {tab === "slides" && (
                <button
                  onClick={() => {
                    setSelectedItem(null);
                    setModalType("add-slide");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Hero Slide
                </button>
              )}

              {tab === "trip-bookings" && (
                <button
                  type="button"
                  onClick={() =>
                    exportCsvFile(
                      `travago-trip-bookings-${new Date().toISOString().slice(0, 10)}.csv`,
                      [
                        "Booking ID",
                        "Trip Title",
                        "Destination",
                        "Guest Name",
                        "Email",
                        "Phone",
                        "Departure Date",
                        "Guests",
                        "Total INR",
                        "Discount INR",
                        "Coupon",
                        "Payment Status",
                        "Status",
                        "Txn Ref",
                      ],
                      filteredTripBookings.map((b) => [
                        b.id,
                        b.trip.title,
                        b.trip.destination,
                        b.user.name,
                        b.user.email,
                        b.travelerPhone || b.user.phone || "",
                        b.startDate,
                        b.guests,
                        b.totalAmount,
                        b.discountAmount,
                        b.couponCode || "",
                        b.paymentStatus,
                        b.status,
                        b.paymentTxnRef || "",
                      ])
                    )
                  }
                  className="px-4 py-2.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800 font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#00AA6C]" /> Export CSV
                </button>
              )}

              {tab === "marketplace-bookings" && (
                <button
                  type="button"
                  onClick={() =>
                    exportCsvFile(
                      `travago-creator-payouts-${new Date().toISOString().slice(0, 10)}.csv`,
                      [
                        "Booking ID",
                        "Assignment Title",
                        "Creator",
                        "Client",
                        "Total INR",
                        "Platform Fee INR",
                        "Creator Earnings INR",
                        "Payment Status",
                        "Status",
                      ],
                      filteredBookings.map((b) => [
                        b.id,
                        b.title,
                        b.creator.displayName,
                        b.client.name,
                        b.totalAmount,
                        b.platformFee,
                        b.creatorEarnings,
                        b.paymentStatus,
                        b.status,
                      ])
                    )
                  }
                  className="px-4 py-2.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800 font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#00AA6C]" /> Export Payouts CSV
                </button>
              )}

              {tab === "users" && (
                <button
                  type="button"
                  onClick={() =>
                    exportCsvFile(
                      `travago-users-${new Date().toISOString().slice(0, 10)}.csv`,
                      ["User ID", "Name", "Email", "Phone", "Role", "Joined Date"],
                      filteredUsers.map((u) => [
                        u.id,
                        u.name,
                        u.email,
                        u.phone || "",
                        u.role,
                        new Date(u.createdAt).toISOString().slice(0, 10),
                      ])
                    )
                  }
                  className="px-4 py-2.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800 font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#00AA6C]" /> Export Users CSV
                </button>
              )}

              {tab === "creators" && (
                <button
                  type="button"
                  onClick={() =>
                    exportCsvFile(
                      `travago-creators-${new Date().toISOString().slice(0, 10)}.csv`,
                      ["ID", "Display Name", "Category", "City", "State", "Starting Price", "Verified"],
                      filteredCreators.map((c) => [
                        c.id,
                        c.displayName,
                        c.primaryCategory,
                        c.city,
                        c.state,
                        c.startingPrice,
                        c.isVerified ? "Yes" : "No",
                      ])
                    )
                  }
                  className="px-4 py-2.5 rounded-xl border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800 font-bold text-xs flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#00AA6C]" /> Export Creators CSV
                </button>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 1: OVERVIEW DASHBOARD */}
        {/* ========================================================================= */}
        {tab === "overview" && (
          <div className="space-y-6">
            {/* Quick Actions Panel */}
            <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs">
              <h2 className="text-base font-extrabold text-black font-display mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#00AA6C]" /> Quick Management Shortcuts
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  onClick={() => {
                    setTab("creators");
                    setModalType("add-creator");
                  }}
                  className="p-3.5 rounded-2xl bg-neutral-50 hover:bg-[#EAFBF4] border border-neutral-200 hover:border-[#00AA6C]/40 text-left transition-all"
                >
                  <Camera className="w-5 h-5 text-[#00AA6C] mb-1.5" />
                  <p className="text-xs font-bold text-neutral-900">Add Creator</p>
                  <p className="text-[11px] text-neutral-500">Photographer / Reels</p>
                </button>

                <button
                  onClick={() => {
                    setTab("campaigns");
                    setModalType("add-campaign");
                  }}
                  className="p-3.5 rounded-2xl bg-neutral-50 hover:bg-[#EAFBF4] border border-neutral-200 hover:border-[#00AA6C]/40 text-left transition-all"
                >
                  <Megaphone className="w-5 h-5 text-[#00AA6C] mb-1.5" />
                  <p className="text-xs font-bold text-neutral-900">Publish Campaign</p>
                  <p className="text-[11px] text-neutral-500">Sponsored Trip / Gig</p>
                </button>

                <button
                  onClick={() => {
                    setTab("trips");
                    setModalType("add-trip");
                  }}
                  className="p-3.5 rounded-2xl bg-neutral-50 hover:bg-[#EAFBF4] border border-neutral-200 hover:border-[#00AA6C]/40 text-left transition-all"
                >
                  <Compass className="w-5 h-5 text-[#00AA6C] mb-1.5" />
                  <p className="text-xs font-bold text-neutral-900">Create Trip Package</p>
                  <p className="text-[11px] text-neutral-500">Multi-Day Indian Circuit</p>
                </button>

                <button
                  onClick={() => {
                    setTab("businesses");
                    setModalType("add-business");
                  }}
                  className="p-3.5 rounded-2xl bg-neutral-50 hover:bg-[#EAFBF4] border border-neutral-200 hover:border-[#00AA6C]/40 text-left transition-all"
                >
                  <Building className="w-5 h-5 text-[#00AA6C] mb-1.5" />
                  <p className="text-xs font-bold text-neutral-900">Add Hotel / Brand</p>
                  <p className="text-[11px] text-neutral-500">Tourism Partner</p>
                </button>
              </div>
            </div>

            {/* Recent Marketplace Activity & Bookings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-extrabold text-black font-display flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-[#00AA6C]" /> Recent Marketplace Bookings
                  </h3>
                  <button
                    onClick={() => setTab("marketplace-bookings")}
                    className="text-xs font-bold text-[#00AA6C] hover:underline"
                  >
                    View All ({data.marketplaceBookings.length})
                  </button>
                </div>

                {data.marketplaceBookings.length === 0 ? (
                  <p className="text-xs text-neutral-400 py-6 text-center">No marketplace bookings yet.</p>
                ) : (
                  <div className="space-y-3">
                    {data.marketplaceBookings.slice(0, 5).map((b) => (
                      <div
                        key={b.id}
                        className="p-3 rounded-2xl bg-neutral-50 border border-neutral-100 flex items-center justify-between text-xs"
                      >
                        <div>
                          <p className="font-bold text-neutral-900">{b.title}</p>
                          <p className="text-[11px] text-neutral-500">
                            Creator: {b.creator.displayName} • Client: {b.client.name}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-extrabold text-black">{formatCurrency(b.totalAmount)}</p>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              b.paymentStatus === "EscrowPaid"
                                ? "bg-amber-100 text-amber-800"
                                : b.paymentStatus === "Disbursed"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-neutral-200 text-neutral-700"
                            }`}
                          >
                            {b.paymentStatus}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pending Verification & Applications */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-extrabold text-black font-display flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-amber-600" /> Pending Partner & Trip Reviews
                  </h3>
                  <button
                    onClick={() => setTab("partner-applications")}
                    className="text-xs font-bold text-[#00AA6C] hover:underline"
                  >
                    Review Queue
                  </button>
                </div>

                <div className="space-y-3">
                  {(data.partnerApplications || [])
                    .filter((a) => a.status === "Pending Review")
                    .slice(0, 3)
                    .map((a) => (
                      <div
                        key={a.id}
                        className="p-3 rounded-2xl bg-amber-50/60 border border-amber-200/80 flex items-center justify-between text-xs"
                      >
                        <div>
                          <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-200 px-1.5 py-0.5 rounded-md">
                            {a.type} ID Proof
                          </span>
                          <p className="font-bold text-neutral-900 mt-1">{a.name} ({a.city}, {a.state})</p>
                          <p className="text-[11px] text-neutral-500">
                            Doc: {a.documentType} • {a.phone}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => reviewPartnerApp(a.id, "Approved")}
                            className="px-2.5 py-1 rounded-lg bg-[#00AA6C] text-black font-bold text-[11px]"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => reviewPartnerApp(a.id, "Rejected")}
                            className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 font-bold text-[11px]"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}

                  {(data.tripPackages || [])
                    .filter((t) => t.status === "Pending Review")
                    .slice(0, 3)
                    .map((t) => (
                      <div
                        key={t.id}
                        className="p-3 rounded-2xl bg-blue-50/60 border border-blue-200/80 flex items-center justify-between text-xs"
                      >
                        <div>
                          <span className="text-[10px] font-black uppercase text-blue-800 bg-blue-200 px-1.5 py-0.5 rounded-md">
                            Trip Package Review
                          </span>
                          <p className="font-bold text-neutral-900 mt-1">{t.title}</p>
                          <p className="text-[11px] text-neutral-500">
                            {t.destination} • {t.durationDays} Days • {formatCurrency(t.price)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => updateTripStatus(t.id, "Approved")}
                            className="px-2.5 py-1 rounded-lg bg-[#00AA6C] text-black font-bold text-[11px]"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => updateTripStatus(t.id, "Rejected")}
                            className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 font-bold text-[11px]"
                          >
                            Reject
                          </button>
                        </div>
                      </div>
                    ))}

                  {(data.partnerApplications || []).filter((a) => a.status === "Pending Review").length === 0 &&
                    (data.tripPackages || []).filter((t) => t.status === "Pending Review").length === 0 && (
                      <div className="py-6 text-center text-xs text-neutral-400">
                        <CheckCircle2 className="w-6 h-6 text-[#00AA6C] mx-auto mb-1 opacity-70" />
                        All partner applications and trip submissions are up to date!
                      </div>
                    )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: CREATORS MANAGEMENT */}
        {/* ========================================================================= */}
        {tab === "creators" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#002D1E] text-white uppercase text-[10px] font-black tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Creator</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">Starting Price</th>
                      <th className="py-3 px-4">Followers</th>
                      <th className="py-3 px-4">Status & Badges</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredCreators.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-neutral-400">
                          No creators found matching "{searchQuery}".
                        </td>
                      </tr>
                    ) : (
                      filteredCreators.map((creator) => (
                        <tr key={creator.id} className="hover:bg-neutral-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={creator.profileImage}
                                alt={creator.displayName}
                                className="w-9 h-9 rounded-full object-cover border border-neutral-200"
                              />
                              <div>
                                <p className="font-extrabold text-neutral-900 flex items-center gap-1">
                                  {creator.displayName}
                                  {creator.isVerified && (
                                    <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" />
                                  )}
                                </p>
                                <p className="text-[11px] text-neutral-400">
                                  {creator.user.email}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-semibold text-neutral-700">
                            {creator.primaryCategory}
                          </td>
                          <td className="py-3 px-4 text-neutral-600">
                            {creator.city}, {creator.state}
                          </td>
                          <td className="py-3 px-4 font-extrabold text-black">
                            {formatCurrency(creator.startingPrice)}
                          </td>
                          <td className="py-3 px-4 text-neutral-600 font-medium">
                            {creator.instagramFollowers.toLocaleString()}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <button
                                onClick={() => toggleCreatorVerified(creator.id, creator.isVerified)}
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                                  creator.isVerified
                                    ? "bg-[#EAFBF4] text-[#006B43] border border-[#00AA6C]/30"
                                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                                }`}
                              >
                                {creator.isVerified ? "✓ Verified" : "Unverified"}
                              </button>
                              <button
                                onClick={() => toggleCreatorFeatured(creator.id, creator.featured)}
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                                  creator.featured
                                    ? "bg-amber-100 text-amber-800 border border-amber-300"
                                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                                }`}
                              >
                                {creator.featured ? "★ Featured" : "Standard"}
                              </button>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <Link
                                href={`/creators/${creator.slug}`}
                                target="_blank"
                                className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700"
                                title="View Public Profile"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </Link>
                              <button
                                onClick={() => {
                                  setSelectedItem(creator);
                                  setModalType("edit-creator");
                                }}
                                className="p-1.5 rounded-lg bg-[#EAFBF4] hover:bg-[#D5F7E8] text-[#006B43]"
                                title="Edit Creator"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() =>
                                  handleGenericDelete(`/api/admin/creators/${creator.id}`, "Creator Profile")
                                }
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                                title="Delete Creator"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: CAMPAIGNS & SPONSORED TRIPS */}
        {/* ========================================================================= */}
        {tab === "campaigns" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#002D1E] text-white uppercase text-[10px] font-black tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Campaign Title</th>
                      <th className="py-3 px-4">Brand / Hotel</th>
                      <th className="py-3 px-4">Destination</th>
                      <th className="py-3 px-4">Budget</th>
                      <th className="py-3 px-4">Required Creator</th>
                      <th className="py-3 px-4">Type & Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredCampaigns.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-neutral-400">
                          No campaigns found matching "{searchQuery}".
                        </td>
                      </tr>
                    ) : (
                      filteredCampaigns.map((camp) => (
                        <tr key={camp.id} className="hover:bg-neutral-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <p className="font-extrabold text-neutral-900">{camp.title}</p>
                            <p className="text-[11px] text-neutral-400">
                              Deadline: {camp.deadline} • {camp._count.applications} Applicants
                            </p>
                          </td>
                          <td className="py-3 px-4 font-bold text-neutral-800">
                            {camp.business.companyName}
                          </td>
                          <td className="py-3 px-4 text-neutral-600">
                            {camp.destination}, {camp.state}
                          </td>
                          <td className="py-3 px-4 font-extrabold text-black">
                            {formatCurrency(camp.budget)}
                          </td>
                          <td className="py-3 px-4 text-neutral-700 font-medium">
                            {camp.categoryRequired}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {camp.isSponsoredTrip && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-purple-100 text-purple-800">
                                  Sponsored Trip
                                </span>
                              )}
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  camp.status === "Open"
                                    ? "bg-[#EAFBF4] text-[#006B43]"
                                    : "bg-neutral-100 text-neutral-600"
                                }`}
                              >
                                {camp.status}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <Link
                                href={`/campaigns/${camp.id}`}
                                target="_blank"
                                className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700"
                                title="View Public Campaign"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </Link>
                              <button
                                onClick={() => {
                                  setSelectedItem(camp);
                                  setModalType("edit-campaign");
                                }}
                                className="p-1.5 rounded-lg bg-[#EAFBF4] hover:bg-[#D5F7E8] text-[#006B43]"
                                title="Edit Campaign"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() =>
                                  handleGenericDelete(`/api/admin/campaigns/${camp.id}`, "Campaign")
                                }
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                                title="Delete Campaign"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: BRANDS & HOTELS */}
        {/* ========================================================================= */}
        {tab === "businesses" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#002D1E] text-white uppercase text-[10px] font-black tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Brand / Property</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Location</th>
                      <th className="py-3 px-4">GSTIN</th>
                      <th className="py-3 px-4">Campaigns</th>
                      <th className="py-3 px-4">Verified</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredBusinesses.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-neutral-400">
                          No brands found matching "{searchQuery}".
                        </td>
                      </tr>
                    ) : (
                      filteredBusinesses.map((biz) => (
                        <tr key={biz.id} className="hover:bg-neutral-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <p className="font-extrabold text-neutral-900">{biz.companyName}</p>
                            <p className="text-[11px] text-neutral-400">
                              {biz.user.email} • {biz.website || "No website"}
                            </p>
                          </td>
                          <td className="py-3 px-4 font-semibold text-neutral-700">
                            {biz.brandType}
                          </td>
                          <td className="py-3 px-4 text-neutral-600">
                            {biz.city}, {biz.state}
                          </td>
                          <td className="py-3 px-4 font-mono text-[11px] text-neutral-600">
                            {biz.gstin || "—"}
                          </td>
                          <td className="py-3 px-4 font-bold text-neutral-800">
                            {biz._count.campaigns} Active
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => toggleBusinessVerified(biz.id, biz.isVerified)}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all ${
                                biz.isVerified
                                  ? "bg-[#EAFBF4] text-[#006B43] border border-[#00AA6C]/30"
                                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                              }`}
                            >
                              {biz.isVerified ? "✓ Verified Brand" : "Unverified"}
                            </button>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => {
                                  setSelectedItem(biz);
                                  setModalType("edit-business");
                                }}
                                className="p-1.5 rounded-lg bg-[#EAFBF4] hover:bg-[#D5F7E8] text-[#006B43]"
                                title="Edit Brand"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() =>
                                  handleGenericDelete(`/api/admin/businesses/${biz.id}`, "Brand Profile")
                                }
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                                title="Delete Brand"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: TRIPS & YATRAS */}
        {/* ========================================================================= */}
        {tab === "trips" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#002D1E] text-white uppercase text-[10px] font-black tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Trip Title</th>
                      <th className="py-3 px-4">Destination</th>
                      <th className="py-3 px-4">Duration & Group</th>
                      <th className="py-3 px-4">Package Price</th>
                      <th className="py-3 px-4">Planner / Operator</th>
                      <th className="py-3 px-4">Review Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredTrips.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-neutral-400">
                          No trip packages found matching "{searchQuery}".
                        </td>
                      </tr>
                    ) : (
                      filteredTrips.map((trip) => (
                        <tr key={trip.id} className="hover:bg-neutral-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <p className="font-extrabold text-neutral-900">{trip.title}</p>
                            <p className="text-[11px] text-neutral-400">
                              Pickup: {trip.pickupPoint} • {trip.bookingCount ?? 0} Bookings
                            </p>
                          </td>
                          <td className="py-3 px-4 text-neutral-700 font-semibold">
                            {trip.destination}, {trip.state}
                          </td>
                          <td className="py-3 px-4 text-neutral-600">
                            {trip.durationDays} Days • Max {trip.maxGroupSize}
                          </td>
                          <td className="py-3 px-4 font-extrabold text-black">
                            {formatCurrency(trip.price)}
                          </td>
                          <td className="py-3 px-4 text-neutral-600">
                            {trip.planner.name}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                  trip.status === "Approved"
                                    ? "bg-[#EAFBF4] text-[#006B43]"
                                    : trip.status === "Rejected"
                                    ? "bg-rose-100 text-rose-700"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {trip.status}
                              </span>
                              {trip.status !== "Approved" && (
                                <button
                                  onClick={() => updateTripStatus(trip.id, "Approved")}
                                  className="text-[10px] font-bold text-[#00AA6C] hover:underline"
                                >
                                  Approve
                                </button>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <Link
                                href={`/trips/${trip.id}`}
                                target="_blank"
                                className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700"
                                title="View Trip"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </Link>
                              <button
                                onClick={() => {
                                  setSelectedItem(trip);
                                  setModalType("edit-trip");
                                }}
                                className="p-1.5 rounded-lg bg-[#EAFBF4] hover:bg-[#D5F7E8] text-[#006B43]"
                                title="Edit Trip"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() =>
                                  handleGenericDelete(`/api/admin/trips/${trip.id}`, "Trip Package")
                                }
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                                title="Delete Trip"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: MARKETPLACE BOOKINGS & ESCROW */}
        {/* ========================================================================= */}
        {tab === "marketplace-bookings" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#002D1E] text-white uppercase text-[10px] font-black tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Project / Gig</th>
                      <th className="py-3 px-4">Client</th>
                      <th className="py-3 px-4">Creator</th>
                      <th className="py-3 px-4">Total Amount</th>
                      <th className="py-3 px-4">{data.platformSettings?.commissionRate ?? 10}% Platform Fee</th>
                      <th className="py-3 px-4">Escrow Status</th>
                      <th className="py-3 px-4 text-right">Escrow Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredBookings.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-neutral-400">
                          No marketplace bookings found matching "{searchQuery}".
                        </td>
                      </tr>
                    ) : (
                      filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-neutral-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <p className="font-extrabold text-neutral-900">{b.title}</p>
                            <p className="text-[11px] text-neutral-400">
                              Date: {b.startDate} • Location: {b.location}
                            </p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-bold text-neutral-800">{b.client.name}</p>
                            <p className="text-[11px] text-neutral-400">{b.client.email}</p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-bold text-neutral-800">{b.creator.displayName}</p>
                            <p className="text-[11px] text-neutral-400">{b.creator.primaryCategory}</p>
                          </td>
                          <td className="py-3 px-4 font-black text-black">
                            {formatCurrency(b.totalAmount)}
                          </td>
                          <td className="py-3 px-4 font-bold text-[#006B43]">
                            {formatCurrency(b.platformFee)}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                b.paymentStatus === "EscrowPaid"
                                  ? "bg-amber-100 text-amber-800"
                                  : b.paymentStatus === "Disbursed"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : b.paymentStatus === "Refunded"
                                  ? "bg-rose-100 text-rose-700"
                                  : "bg-neutral-100 text-neutral-600"
                              }`}
                            >
                              {b.paymentStatus}
                            </span>
                            <p className="text-[10px] text-neutral-400 mt-0.5 font-medium">
                              Stage: {b.status}
                            </p>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5 flex-wrap">
                              {b.paymentStatus === "EscrowPaid" && (
                                <button
                                  onClick={() =>
                                    updateMarketplaceBooking(b.id, {
                                      paymentStatus: "Disbursed",
                                      status: "Completed",
                                    })
                                  }
                                  className="px-2.5 py-1 rounded-lg bg-[#00AA6C] text-black font-extrabold text-[10px] shadow-xs"
                                  title="Release 90% payout to creator"
                                >
                                  Release Payout
                                </button>
                              )}
                              {b.paymentStatus === "EscrowPaid" && (
                                <button
                                  onClick={() =>
                                    updateMarketplaceBooking(b.id, {
                                      paymentStatus: "Refunded",
                                      status: "Cancelled",
                                    })
                                  }
                                  className="px-2 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-[10px]"
                                  title="Refund client in full"
                                >
                                  Refund
                                </button>
                              )}
                              <button
                                onClick={() =>
                                  handleGenericDelete(
                                    `/api/admin/marketplace-bookings/${b.id}`,
                                    "Marketplace Booking"
                                  )
                                }
                                className="p-1.5 rounded-lg bg-neutral-100 hover:bg-rose-100 hover:text-rose-700 text-neutral-500"
                                title="Delete Booking"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6B: MULTI-DAY TRIP BOOKINGS & GUEST MANAGER */}
        {/* ========================================================================= */}
        {tab === "trip-bookings" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#002D1E] text-white uppercase text-[10px] font-black tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Tour Package &amp; Route</th>
                      <th className="py-3 px-4">Traveller Details</th>
                      <th className="py-3 px-4">Departure &amp; Guests</th>
                      <th className="py-3 px-4">Amount &amp; Coupon</th>
                      <th className="py-3 px-4">Status &amp; Payment</th>
                      <th className="py-3 px-4 text-right">Ticket / Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredTripBookings.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-neutral-400">
                          No trip bookings matching search filter.
                        </td>
                      </tr>
                    ) : (
                      filteredTripBookings.map((tb) => (
                        <tr key={tb.id} className="hover:bg-neutral-50/70 transition-colors">
                          <td className="py-3 px-4 max-w-[230px]">
                            <p className="font-bold text-black truncate">{tb.trip.title}</p>
                            <p className="text-[11px] text-neutral-500">
                              {tb.trip.originCity} → {tb.trip.destination} ({tb.trip.durationDays}D)
                            </p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-bold text-neutral-900">{tb.user.name}</p>
                            <p className="text-[11px] text-neutral-500">{tb.user.email}</p>
                            {(tb.travelerPhone || tb.user.phone) && (
                              <p className="text-[10px] text-neutral-500 font-mono">
                                {tb.travelerPhone || tb.user.phone}
                              </p>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-bold text-neutral-900">{tb.startDate}</p>
                            <p className="text-[11px] text-neutral-500">
                              {tb.guests} Guest{tb.guests > 1 ? "s" : ""}
                            </p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-extrabold text-black">
                              {formatCurrency(tb.totalAmount)}
                            </p>
                            {tb.couponCode && (
                              <span className="inline-block text-[10px] font-mono bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded mt-0.5">
                                {tb.couponCode} (-{formatCurrency(tb.discountAmount)})
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex flex-col gap-1.5">
                              <select
                                value={tb.status}
                                onChange={(e) =>
                                  handleUpdateTripBooking(tb.id, { status: e.target.value })
                                }
                                className="px-2 py-1 rounded-lg border border-neutral-200 bg-white text-[11px] font-bold outline-none focus:border-[#00AA6C]"
                              >
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                              <select
                                value={tb.paymentStatus}
                                onChange={(e) =>
                                  handleUpdateTripBooking(tb.id, { paymentStatus: e.target.value })
                                }
                                className={`px-2 py-1 rounded-lg border text-[10px] font-extrabold outline-none ${
                                  tb.paymentStatus === "Paid"
                                    ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                                    : tb.paymentStatus === "Refunded"
                                    ? "border-rose-300 bg-rose-50 text-rose-700"
                                    : "border-neutral-200 bg-neutral-50 text-neutral-700"
                                }`}
                              >
                                <option value="Unpaid">Unpaid</option>
                                <option value="Paid">Paid</option>
                                <option value="Refunded">Refunded</option>
                              </select>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <Link
                                href={`/bookings/ticket/${tb.id}?type=trip`}
                                target="_blank"
                                className="px-2.5 py-1.5 rounded-lg bg-[#EAFBF4] hover:bg-emerald-100 text-[#006B43] font-bold text-[10px] inline-flex items-center gap-1"
                                title="Open GST Ticket & Invoice"
                              >
                                <FileText className="w-3 h-3" /> Ticket
                              </Link>
                              <button
                                type="button"
                                onClick={() =>
                                  handleGenericDelete(
                                    `/api/admin/trip-bookings/${tb.id}`,
                                    "Trip Booking"
                                  )
                                }
                                className="p-1.5 rounded-lg bg-neutral-100 hover:bg-rose-100 hover:text-rose-700 text-neutral-500 cursor-pointer"
                                title="Delete Booking"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6C: CAMPAIGN APPLICATIONS & PITCHES INSPECTOR */}
        {/* ========================================================================= */}
        {tab === "pitches" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#002D1E] text-white uppercase text-[10px] font-black tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Campaign &amp; Destination</th>
                      <th className="py-3 px-4">Applicant Creator</th>
                      <th className="py-3 px-4">Proposed Bid</th>
                      <th className="py-3 px-4">Pitch Message</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredApplications.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-neutral-400">
                          No campaign applications matching filter.
                        </td>
                      </tr>
                    ) : (
                      filteredApplications.map((app) => (
                        <tr key={app.id} className="hover:bg-neutral-50/70 transition-colors">
                          <td className="py-3 px-4 max-w-[210px]">
                            <p className="font-bold text-black truncate">{app.campaign.title}</p>
                            <p className="text-[11px] text-neutral-500">
                              {app.campaign.destination} • Budget {formatCurrency(app.campaign.budget)}
                            </p>
                          </td>
                          <td className="py-3 px-4">
                            <Link
                              href={`/creators/${app.creator.slug}`}
                              target="_blank"
                              className="font-bold text-[#006B43] hover:underline"
                            >
                              {app.creator.displayName}
                            </Link>
                            <p className="text-[11px] text-neutral-500">{app.creator.city}</p>
                          </td>
                          <td className="py-3 px-4 font-extrabold text-black">
                            {formatCurrency(app.proposedPrice)}
                          </td>
                          <td className="py-3 px-4 max-w-[260px]">
                            <p className="text-neutral-700 line-clamp-2">{app.pitchMessage}</p>
                          </td>
                          <td className="py-3 px-4">
                            <select
                              value={app.status}
                              onChange={(e) => handleUpdateCampaignApp(app.id, e.target.value)}
                              className="px-2.5 py-1 rounded-lg border border-neutral-200 bg-white text-[11px] font-bold outline-none focus:border-[#00AA6C]"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Shortlisted">Shortlisted</option>
                              <option value="Accepted">Accepted</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() =>
                                handleGenericDelete(
                                  `/api/admin/campaign-applications/${app.id}`,
                                  "Campaign Application"
                                )
                              }
                              className="p-1.5 rounded-lg bg-neutral-100 hover:bg-rose-100 hover:text-rose-700 text-neutral-500 cursor-pointer"
                              title="Delete Pitch"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6D: REVIEWS & RATINGS MODERATION */}
        {/* ========================================================================= */}
        {tab === "reviews" && (
          <div className="space-y-4">
            {filteredReviews.length === 0 ? (
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-12 text-center text-xs text-neutral-400">
                No reviews matching search query.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-white rounded-2xl border border-neutral-200/80 p-5 shadow-2xs flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          {rev.rating}.0 / 5
                        </span>
                        <span className="text-[11px] text-neutral-400">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-700 leading-relaxed">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>
                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <p className="font-bold text-neutral-900 truncate">
                          By {rev.user.name}
                        </p>
                        <Link
                          href={`/creators/${rev.creator.slug}`}
                          target="_blank"
                          className="text-[11px] font-semibold text-[#006B43] hover:underline truncate block"
                        >
                          Creator: {rev.creator.displayName}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleGenericDelete(
                            `/api/admin/reviews/${rev.id}`,
                            "Client Review"
                          )
                        }
                        className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 7: USERS & ROLES */}
        {/* ========================================================================= */}
        {tab === "users" && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#002D1E] text-white uppercase text-[10px] font-black tracking-wider">
                    <tr>
                      <th className="py-3 px-4">User</th>
                      <th className="py-3 px-4">Contact (Email / Phone)</th>
                      <th className="py-3 px-4">Current Role</th>
                      <th className="py-3 px-4">KYC Verification</th>
                      <th className="py-3 px-4">Change Role</th>
                      <th className="py-3 px-4">Registered Date</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-neutral-400">
                          No users found matching "{searchQuery}".
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((u) => {
                        const latestKyc = u.partnerApplications?.[0];
                        return (
                        <tr key={u.id} className="hover:bg-neutral-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={u.profilePhoto}
                                alt={u.name}
                                className="w-7 h-7 rounded-full object-cover border border-neutral-200"
                              />
                              <span className="font-extrabold text-neutral-900">{u.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-neutral-600">
                            <p>{u.email}</p>
                            {u.phone && <p className="text-[11px] text-neutral-400">+91 {u.phone}</p>}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                u.role === "admin"
                                  ? "bg-rose-100 text-rose-800"
                                  : u.role === "creator"
                                  ? "bg-purple-100 text-purple-800"
                                  : u.role === "business"
                                  ? "bg-blue-100 text-blue-800"
                                  : u.role === "planner"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-neutral-100 text-neutral-700"
                              }`}
                            >
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {u.isVerified ? (
                              <div className="space-y-0.5">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EAFBF4] text-[#006B43] border border-[#00AA6C]/30 text-[10px] font-black">
                                  <CheckCircle2 className="w-3 h-3" /> Verified
                                </span>
                                {u.verificationDocType && (
                                  <p className="text-[10px] font-mono text-neutral-500">
                                    {u.verificationDocType}: {u.verificationDocNumber}
                                  </p>
                                )}
                              </div>
                            ) : latestKyc ? (
                              <button
                                type="button"
                                onClick={() => setTab("partner-applications")}
                                className="inline-flex flex-col items-start text-left hover:underline"
                              >
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                    latestKyc.status === "Pending Review"
                                      ? "bg-amber-100 text-amber-800"
                                      : latestKyc.status === "Rejected"
                                      ? "bg-rose-100 text-rose-700"
                                      : "bg-neutral-100 text-neutral-700"
                                  }`}
                                >
                                  {latestKyc.status}
                                </span>
                                <span className="text-[10px] text-neutral-500 font-mono mt-0.5">
                                  View Doc ({latestKyc.documentType}) →
                                </span>
                              </button>
                            ) : (
                              <span className="text-[11px] text-neutral-400">Not submitted</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <select
                              value={u.role}
                              onChange={(e) => updateUserRole(u.id, e.target.value)}
                              className="px-2.5 py-1 rounded-lg border border-neutral-200 bg-white text-xs font-semibold focus:ring-1 focus:ring-[#00AA6C] outline-none"
                            >
                              <option value="traveller">traveller</option>
                              <option value="creator">creator</option>
                              <option value="business">business</option>
                              <option value="planner">planner</option>
                              <option value="admin">admin</option>
                            </select>
                          </td>
                          <td className="py-3 px-4 text-neutral-500 font-mono text-[11px]">
                            {new Date(u.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4 text-right">
                            {u.id !== user.id && (
                              <button
                                onClick={() =>
                                  handleGenericDelete(`/api/admin/users/${u.id}`, "User Account")
                                }
                                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                                title="Delete User"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </td>
                        </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 8: ID VERIFICATION & PARTNER APPLICATIONS */}
        {/* ========================================================================= */}
        {tab === "partner-applications" && (
          <div className="space-y-4">
            {/* Filter & Summary Bar */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
              <div className="flex flex-wrap items-center gap-2">
                {(["All", "Pending Review", "Approved", "Rejected"] as const).map((st) => {
                  const cnt =
                    st === "All"
                      ? (data.partnerApplications || []).length
                      : (data.partnerApplications || []).filter((a) => a.status === st).length;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setPartnerFilterStatus(st)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        partnerFilterStatus === st
                          ? "bg-[#002D1E] text-white shadow-xs"
                          : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                      }`}
                    >
                      {st} ({cnt})
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] font-semibold text-neutral-500">
                Showing {filteredPartnerApps.length} verification submissions with full KYC &amp; profile details
              </p>
            </div>

            {filteredPartnerApps.length === 0 ? (
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-10 text-center text-xs text-neutral-500">
                No verification applications found for this filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredPartnerApps.map((app) => (
                  <div
                    key={app.id}
                    className="bg-white rounded-3xl border border-neutral-200/80 p-5 shadow-xs space-y-3.5 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <img
                            src={app.profilePhoto || app.user?.profilePhoto || "/images/avatar-default.svg"}
                            alt={app.name}
                            className="w-12 h-12 rounded-2xl object-cover border border-neutral-200 shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span
                                className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                                  app.status === "Approved"
                                    ? "bg-[#EAFBF4] text-[#006B43]"
                                    : app.status === "Rejected"
                                    ? "bg-rose-100 text-rose-700"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {app.type.toUpperCase()} • {app.status}
                              </span>
                              {app.operatorType && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                                  {app.operatorType}
                                </span>
                              )}
                            </div>
                            <h4 className="text-sm font-extrabold text-black mt-1">
                              {app.name}
                              {app.companyOrBrand ? ` — ${app.companyOrBrand}` : ""}
                            </h4>
                            <p className="text-xs text-neutral-600">
                              {app.email} • {app.phone}
                            </p>
                            <p className="text-[11px] text-neutral-500">
                              {app.city}, {app.state}
                              {app.address ? ` • ${app.address}` : ""}
                            </p>
                          </div>
                        </div>
                        {app.documentImage && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedItem(app);
                              setAdminReviewNote(app.adminNote || "");
                              setModalType("inspect-application");
                            }}
                            className="block w-20 h-14 rounded-xl overflow-hidden border border-neutral-200 shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
                            title="Inspect Full Details & ID Document"
                          >
                            <img
                              src={app.documentImage}
                              alt="ID Document"
                              className="w-full h-full object-cover"
                            />
                          </button>
                        )}
                      </div>

                      {/* Complete Metadata Grid */}
                      <div className="bg-neutral-50 rounded-2xl p-3.5 text-xs space-y-1.5 border border-neutral-100">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          <p className="font-semibold text-neutral-700">
                            Primary ID:{" "}
                            <span className="font-mono text-neutral-900">
                              {app.documentType} ({app.documentNumber})
                            </span>
                          </p>
                          {app.secondaryDocType && (
                            <p className="font-semibold text-neutral-700">
                              Secondary:{" "}
                              <span className="font-mono text-neutral-900">
                                {app.secondaryDocType} ({app.secondaryDocNumber || "N/A"})
                              </span>
                            </p>
                          )}
                          <p className="text-neutral-600">
                            <span className="font-semibold text-neutral-700">Languages:</span> {app.languages}
                          </p>
                          <p className="text-neutral-600">
                            <span className="font-semibold text-neutral-700">Experience:</span> {app.experienceYears} yrs
                          </p>
                          {app.emergencyContact && (
                            <p className="text-neutral-600">
                              <span className="font-semibold text-neutral-700">Emergency:</span> {app.emergencyContact}
                            </p>
                          )}
                          {app.payoutDetails && (
                            <p className="text-neutral-600 font-mono text-[11px]">
                              <span className="font-sans font-semibold text-neutral-700">UPI / Bank:</span> {app.payoutDetails}
                            </p>
                          )}
                        </div>

                        {app.expertise && (
                          <p className="text-neutral-600">
                            <span className="font-semibold text-neutral-700">Regions / Expertise:</span> {app.expertise}
                          </p>
                        )}
                        {app.websiteOrSocial && (
                          <p className="text-neutral-600 truncate">
                            <span className="font-semibold text-neutral-700">Social / Web:</span>{" "}
                            <span className="text-[#006B43] font-semibold">{app.websiteOrSocial}</span>
                          </p>
                        )}
                        <p className="text-neutral-600 pt-0.5">{app.bio}</p>

                        {app.user && (
                          <p className="text-[11px] text-neutral-500 pt-1 border-t border-neutral-200/70">
                            Linked User: <span className="font-bold text-neutral-800">{app.user.name}</span> ({app.user.role}) •{" "}
                            {app.user.isVerified ? (
                              <span className="text-[#006B43] font-bold">KYC Verified</span>
                            ) : (
                              <span className="text-amber-700 font-semibold">Pending KYC Badge</span>
                            )}
                          </p>
                        )}

                        {app.adminNote && (
                          <p className="text-[11px] text-rose-700 bg-rose-50 px-2.5 py-1.5 rounded-lg border border-rose-200/70">
                            <strong>Admin Note:</strong> {app.adminNote}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-neutral-100">
                      <span className="text-[10px] text-neutral-400 font-mono">
                        Applied {new Date(app.createdAt).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedItem(app);
                            setAdminReviewNote(app.adminNote || "");
                            setModalType("inspect-application");
                          }}
                          className="px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Full Details
                        </button>
                        <button
                          type="button"
                          onClick={() => reviewPartnerApp(app.id, "Approved")}
                          className="px-3 py-1.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs shadow-xs cursor-pointer"
                        >
                          Approve ID
                        </button>
                        <button
                          type="button"
                          onClick={() => reviewPartnerApp(app.id, "Rejected")}
                          className="px-3 py-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-700 font-bold text-xs cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 9: SHOP GEAR PRODUCTS INVENTORY HUB */}
        {/* ========================================================================= */}
        {tab === "products" && (
          <div className="space-y-6">
            {/* Gear Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="bg-white rounded-2xl p-4 border border-neutral-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">Total Gear Items</p>
                  <p className="text-2xl font-black text-black font-display mt-0.5">{data.products.length}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#006B43] flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-[#00AA6C]" />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-neutral-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">Categories</p>
                  <p className="text-2xl font-black text-black font-display mt-0.5">
                    {Array.from(new Set(data.products.map((p) => p.category))).length}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Tag className="w-5 h-5 text-blue-600" />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-neutral-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">Avg Gear Price</p>
                  <p className="text-2xl font-black text-black font-display mt-0.5">
                    {formatCurrency(
                      Math.round(
                        data.products.reduce((acc, p) => acc + p.price, 0) / (data.products.length || 1)
                      )
                    )}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <IndianRupee className="w-5 h-5 text-amber-600" />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-neutral-200/80 shadow-xs flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">Store Links</p>
                  <p className="text-2xl font-black text-[#006B43] font-display mt-0.5">
                    {data.products.filter((p) => p.affiliateLink).length} Active
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#006B43] flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-[#00AA6C]" />
                </div>
              </div>
            </div>

            {/* Category Filter Pills & Add Button Bar */}
            <div className="bg-white rounded-2xl border border-neutral-200/80 p-3 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: "all", label: "All Gear", count: data.products.length },
                  {
                    id: "Bags",
                    label: "Bags & Backpacks",
                    count: data.products.filter((p) =>
                      ["bags", "backpacks", "luggage"].some((c) => p.category.toLowerCase().includes(c))
                    ).length,
                  },
                  {
                    id: "Footwear",
                    label: "Footwear & Shoes",
                    count: data.products.filter((p) =>
                      ["footwear", "shoes", "boots"].some((c) => p.category.toLowerCase().includes(c))
                    ).length,
                  },
                  {
                    id: "Electronics",
                    label: "Electronics & Power",
                    count: data.products.filter((p) =>
                      ["electronics", "power", "tech", "gadgets"].some((c) =>
                        p.category.toLowerCase().includes(c)
                      )
                    ).length,
                  },
                  {
                    id: "Apparel",
                    label: "Apparel & Jackets",
                    count: data.products.filter((p) =>
                      ["apparel", "jackets", "clothing"].some((c) =>
                        p.category.toLowerCase().includes(c)
                      )
                    ).length,
                  },
                  {
                    id: "Accessories",
                    label: "Accessories",
                    count: data.products.filter((p) =>
                      ["accessories", "gear", "essentials"].some((c) =>
                        p.category.toLowerCase().includes(c)
                      )
                    ).length,
                  },
                ].map((cat) => {
                  const isSelected = gearCategory.toLowerCase() === cat.id.toLowerCase();
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setGearCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? "bg-[#002D1E] text-white shadow-xs"
                          : "text-neutral-600 hover:text-black hover:bg-neutral-100"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                        isSelected ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-600"
                      }`}>
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => {
                  setSelectedItem(null);
                  setProductImageUrl("");
                  setModalType("add-product");
                }}
                className="px-4 py-2 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Gear Item
              </button>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-12 text-center space-y-3">
                <ShoppingBag className="w-12 h-12 text-neutral-300 mx-auto" />
                <h4 className="text-base font-bold text-neutral-800 font-display">No Gear Items Found</h4>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                  No travel gear matched your current category or search query.
                </p>
                <button
                  onClick={() => {
                    setGearCategory("all");
                    setSearchQuery("");
                  }}
                  className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-neutral-700 cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-white rounded-3xl border border-neutral-200/80 p-4 shadow-xs hover:shadow-md hover:border-[#00AA6C]/40 transition-all duration-200 flex flex-col justify-between space-y-3 group"
                  >
                    <div className="space-y-3">
                      {/* Image Container with Badges */}
                      <div className="h-44 rounded-2xl bg-neutral-100 overflow-hidden border border-neutral-100 relative group-hover:scale-[1.01] transition-transform">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/images/product-default.svg";
                          }}
                        />
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="text-[10px] font-black uppercase text-neutral-800 bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-full shadow-2xs">
                            {prod.category}
                          </span>
                        </div>
                        <div className="absolute bottom-2.5 right-2.5">
                          <span className="text-[10px] font-black bg-emerald-600/90 backdrop-blur-xs text-white px-2 py-0.5 rounded-md shadow-2xs">
                            {formatCurrency(prod.price)}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-extrabold text-neutral-900 line-clamp-1 group-hover:text-[#006B43] transition-colors">
                          {prod.name}
                        </h4>
                        <p className="text-[11px] text-neutral-500 line-clamp-2 mt-1 leading-relaxed">
                          {prod.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                      {prod.affiliateLink ? (
                        <a
                          href={prod.affiliateLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#006B43] hover:underline"
                          title="Open external store link in new tab"
                        >
                          <span>Store Link</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[11px] text-neutral-400">Direct Gear</span>
                      )}

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setSelectedItem(prod);
                            setProductImageUrl(prod.image || "");
                            setModalType("edit-product");
                          }}
                          className="p-1.5 rounded-xl bg-[#EAFBF4] hover:bg-[#D5F7E8] text-[#006B43] cursor-pointer transition-colors"
                          title="Edit Gear Item & Image"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            handleGenericDelete(`/api/admin/products/${prod.id}`, "Shop Product")
                          }
                          className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 cursor-pointer transition-colors"
                          title="Delete Gear Item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 10: HERO SLIDES */}
        {/* ========================================================================= */}
        {tab === "slides" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(data.heroSlides || []).map((slide) => (
                <div
                  key={slide.id}
                  className="bg-white rounded-3xl border border-neutral-200/80 p-5 shadow-xs space-y-3"
                >
                  <div className="h-40 rounded-2xl overflow-hidden relative border border-neutral-200">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end text-white">
                      {slide.badge && (
                        <span className="text-[10px] font-black uppercase text-[#34E0A1] bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full w-fit mb-1">
                          {slide.badge}
                        </span>
                      )}
                      <h4 className="text-sm font-black">{slide.title}</h4>
                      <p className="text-xs text-neutral-300 line-clamp-1">{slide.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleSlideActive(slide.id, slide.isActive)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          slide.isActive
                            ? "bg-[#EAFBF4] text-[#006B43] border border-[#00AA6C]/30"
                            : "bg-neutral-100 text-neutral-500"
                        }`}
                      >
                        {slide.isActive ? "✓ Active on Homepage" : "Hidden"}
                      </button>
                      <span className="text-[11px] text-neutral-400 font-mono">
                        Order #{slide.sortOrder}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setSelectedItem(slide);
                          setModalType("edit-slide");
                        }}
                        className="p-1.5 rounded-lg bg-[#EAFBF4] hover:bg-[#D5F7E8] text-[#006B43]"
                        title="Edit Slide"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          handleGenericDelete(`/api/admin/slides/${slide.id}`, "Hero Slide")
                        }
                        className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                        title="Delete Slide"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB: DISCOUNT COUPONS & PROMO CODES */}
        {/* ========================================================================= */}
        {tab === "coupons" && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-xl bg-[#EAFBF4] text-[#006B43] flex items-center justify-center font-bold">
                    <Tag className="w-4 h-4 text-[#00AA6C]" />
                  </span>
                  <h3 className="text-lg font-black text-black font-display">
                    Discount Coupons & Promotional Offers
                  </h3>
                </div>
                <p className="text-xs text-neutral-500">
                  Manage sitewide discount codes, flat ₹ price cuts, and percentage rebates for trips and creator bookings.
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedItem(null);
                  setModalType("add-coupon");
                }}
                className="px-4 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Create Coupon
              </button>
            </div>

            {/* Coupons Table */}
            <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-xs overflow-hidden">
              {(!data.coupons || data.coupons.length === 0) ? (
                <div className="text-center py-16 px-4">
                  <Tag className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                  <p className="font-bold text-neutral-800 text-sm">No coupons found</p>
                  <p className="text-xs text-neutral-500 mt-1">Create your first promo code to boost bookings across India.</p>
                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      setModalType("add-coupon");
                    }}
                    className="mt-4 px-4 py-2 bg-[#00AA6C] text-black rounded-xl text-xs font-bold"
                  >
                    + Create Coupon
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-50/70 border-b border-neutral-100 text-neutral-500 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="py-3.5 px-4">Coupon Code</th>
                        <th className="py-3.5 px-4">Discount</th>
                        <th className="py-3.5 px-4">Rules & Limits</th>
                        <th className="py-3.5 px-4">Usage</th>
                        <th className="py-3.5 px-4">Expiry</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {data.coupons.map((coupon) => (
                        <tr key={coupon.id} className="hover:bg-neutral-50/60 transition-colors">
                          <td className="py-3.5 px-4 font-mono font-black text-black">
                            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 tracking-wide font-extrabold">
                              {coupon.code}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-extrabold text-neutral-900">
                            {coupon.discountType?.toLowerCase() === "percentage" ? (
                              <span className="text-emerald-700 font-black">{coupon.discountValue}% OFF</span>
                            ) : (
                              <span className="text-emerald-700 font-black">₹{coupon.discountValue.toLocaleString("en-IN")} OFF</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-neutral-600">
                            <div>Min Order: ₹{(coupon.minOrderValue || 0).toLocaleString("en-IN")}</div>
                            {coupon.maxDiscount && (
                              <div className="text-[11px] text-neutral-400">Cap: ₹{coupon.maxDiscount.toLocaleString("en-IN")}</div>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-neutral-800">
                              {coupon.usedCount} <span className="text-neutral-400 font-normal">/ {coupon.usageLimit ? coupon.usageLimit : "∞"}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-neutral-500">
                            {coupon.expiryDate ? new Date(coupon.expiryDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "No expiry"}
                          </td>
                          <td className="py-3.5 px-4">
                            <button
                              onClick={() => handleToggleCoupon(coupon.id, coupon.isActive)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-all ${
                                coupon.isActive
                                  ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                              }`}
                            >
                              {coupon.isActive ? "● Active" : "○ Paused"}
                            </button>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => handleGenericDelete(`/api/admin/coupons/${coupon.id}`, `Coupon ${coupon.code}`)}
                              className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                              title="Delete Coupon"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 11: PLATFORM SETTINGS & LEGAL COMPLIANCE */}
        {/* ========================================================================= */}
        {tab === "settings" && (() => {
          const settings = data.platformSettings || {
            platformName: "Travago India Technologies Pvt Ltd",
            commissionRate: 10.0,
            creatorEarningsRate: 90.0,
            escrowWindowHours: 48,
            paymentGatewayProvider: "Travago Pay (INR ₹)",
            gstin: "27AABCT4920K1Z4",
            headquarters: "402 Horizon Chambers, Nariman Point, Mumbai, MH 400021",
            supportEmail: "support@travago.in",
            supportPhone: "+91 22 4890 3100",
            touristHelpline: "Dial 1363 / 1800-11-1363 (Ministry of Tourism)",
            emergencyHelpline: "Dial 112 (Police / Medical / Fire)",
            currency: "INR (₹)",
          };

          return (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Header with Edit Button */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-[#EAFBF4] text-[#006B43] flex items-center justify-center font-bold">
                      <Settings className="w-4 h-4 text-[#00AA6C]" />
                    </span>
                    <h3 className="text-lg font-black text-black font-display">
                      Platform Parameters & Governance
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-500">
                    Configure live marketplace commission, escrow auto-settlement, payment gateway, and official helpline numbers.
                  </p>
                </div>

                <button
                  onClick={() => setModalType("edit-settings")}
                  className="px-4 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" /> Edit Platform Info
                </button>
              </div>

              {/* Financial Parameters */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-black font-display flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-[#00AA6C]" /> Financial Parameters & Escrow Commission
                  </h3>
                  <span className="text-[10px] font-black uppercase text-[#006B43] bg-[#EAFBF4] px-2.5 py-0.5 rounded-full">
                    Live Active
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1">
                    <p className="text-neutral-500 font-bold">Platform Fee (Commission)</p>
                    <p className="text-2xl font-black text-black font-display">
                      {settings.commissionRate}%
                    </p>
                    <p className="text-[11px] text-neutral-400">Deducted from project payouts</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#EAFBF4]/60 border border-[#00AA6C]/20 space-y-1">
                    <p className="text-[#004F32] font-bold">Creator Net Ratio</p>
                    <p className="text-2xl font-black text-[#004F32] font-display">
                      {settings.creatorEarningsRate || (100 - settings.commissionRate)}%
                    </p>
                    <p className="text-[11px] text-[#006B43]/80">Disbursed on milestone approval</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1">
                    <p className="text-neutral-500 font-bold">Escrow Auto-Settlement</p>
                    <p className="text-2xl font-black text-black font-display">
                      {settings.escrowWindowHours} Hours
                    </p>
                    <p className="text-[11px] text-neutral-400">Disbursed if no dispute logged</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1">
                    <p className="text-neutral-500 font-bold">Payment Gateway</p>
                    <p className="text-sm font-black text-neutral-900 break-words leading-snug mt-1">
                      {settings.paymentGatewayProvider}
                    </p>
                    <p className="text-[11px] text-neutral-400">UPI, RuPay, NetBanking</p>
                  </div>
                </div>
              </div>

              {/* Official Legal & Helpline */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-black font-display flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#00AA6C]" /> Official Business Identity & Safety Helplines
                  </h3>
                  <button
                    onClick={() => setModalType("edit-settings")}
                    className="text-xs font-bold text-[#006B43] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" /> Edit Details
                  </button>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-neutral-100 gap-1">
                    <span className="text-neutral-500 font-medium">Registered Corporate Name:</span>
                    <span className="font-bold text-neutral-900">{settings.platformName}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-neutral-100 gap-1">
                    <span className="text-neutral-500 font-medium">GSTIN / Tax ID:</span>
                    <span className="font-mono font-bold text-neutral-900 bg-neutral-100 px-2 py-0.5 rounded-md inline-block w-fit">
                      {settings.gstin}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-neutral-100 gap-1">
                    <span className="text-neutral-500 font-medium">Corporate Headquarters:</span>
                    <span className="font-medium text-neutral-900 text-right max-w-md">{settings.headquarters}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-neutral-100 gap-1">
                    <span className="text-neutral-500 font-medium">Official Support Desk:</span>
                    <span className="font-bold text-neutral-900">{settings.supportEmail} &bull; {settings.supportPhone}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-neutral-100 gap-1">
                    <span className="text-neutral-500 font-medium">Ministry of Tourism Helpline:</span>
                    <span className="font-bold text-[#006B43]">{settings.touristHelpline}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between py-2 gap-1">
                    <span className="text-neutral-500 font-medium">National Emergency Helpline:</span>
                    <span className="font-bold text-rose-700">{settings.emergencyHelpline}</span>
                  </div>
                </div>
              </div>

              {/* Social Media Links (Footer) */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-black font-display flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-[#00AA6C]" /> Social Media Channels (Footer Links)
                  </h3>
                  <button
                    onClick={() => setModalType("edit-settings")}
                    className="text-xs font-bold text-[#006B43] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" /> Edit Social Links
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shrink-0">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-neutral-900">Instagram</p>
                      <p className="text-[11px] text-neutral-500 truncate">{settings.instagramUrl || "Not set"}</p>
                    </div>
                    {settings.instagramUrl && (
                      <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-black">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0">
                      <Youtube className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-neutral-900">YouTube</p>
                      <p className="text-[11px] text-neutral-500 truncate">{settings.youtubeUrl || "Not set"}</p>
                    </div>
                    {settings.youtubeUrl && (
                      <a href={settings.youtubeUrl} target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-black">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center shrink-0">
                      <Twitter className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-neutral-900">X (Twitter)</p>
                      <p className="text-[11px] text-neutral-500 truncate">{settings.twitterUrl || "Not set"}</p>
                    </div>
                    {settings.twitterUrl && (
                      <a href={settings.twitterUrl} target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-black">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-neutral-900">LinkedIn</p>
                      <p className="text-[11px] text-neutral-500 truncate">{settings.linkedinUrl || "Not set"}</p>
                    </div>
                    {settings.linkedinUrl && (
                      <a href={settings.linkedinUrl} target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-black">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center shrink-0">
                      <Facebook className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-neutral-900">Facebook</p>
                      <p className="text-[11px] text-neutral-500 truncate">{settings.facebookUrl || "Not set"}</p>
                    </div>
                    {settings.facebookUrl && (
                      <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-black">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-neutral-900">WhatsApp</p>
                      <p className="text-[11px] text-neutral-500 truncate">{settings.whatsappUrl || "Not set"}</p>
                    </div>
                    {settings.whatsappUrl && (
                      <a href={settings.whatsappUrl} target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-black">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer Brand & Legal Description */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-black font-display flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#00AA6C]" /> Footer Description & Additional Details
                  </h3>
                  <button
                    onClick={() => setModalType("edit-settings")}
                    className="text-xs font-bold text-[#006B43] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" /> Edit Text
                  </button>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1">
                    <p className="text-neutral-500 font-bold">Footer Brand Description</p>
                    <p className="text-neutral-900 leading-relaxed">{settings.footerDescription || "India's premier marketplace for booking verified travel photographers, drone videographers, multi-day yatra circuits, and sponsored brand campaigns."}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1">
                      <p className="text-neutral-500 font-bold">Indian Railways Helpline</p>
                      <p className="font-bold text-neutral-900">{settings.railwayHelpline || "Dial 139 (IRCTC / RailMadad)"}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1">
                      <p className="text-neutral-500 font-bold">Copyright Notice Text</p>
                      <p className="font-bold text-neutral-900">{settings.copyrightText || "Travago India Technologies Pvt. Ltd. All rights reserved."}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Destinations Management Card (Dynamic + Admin Override) */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-black font-display flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#00AA6C]" />
                      {isHi ? "टॉप डेस्टिनेशंस नियंत्रण (होमपेज और फ़ुटर)" : "Top Destinations Control (Homepage & Footer)"}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {isHi
                        ? "ऑटो (लाइव डेटा के अनुसार) चुनें या एडमिन पैनल से मैन्युअल रूप से राज्य चुनें।"
                        : "Switch between Auto (live creator, trip & booking score) or Manual Admin Selection."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveTopDestinations}
                    disabled={savingDestinations}
                    className="px-4 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs inline-flex items-center gap-1.5 shadow-xs transition-all cursor-pointer disabled:opacity-50 self-start sm:self-auto"
                  >
                    {savingDestinations ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        {isHi ? "सेव हो रहा है..." : "Saving..."}
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        {isHi ? "डेस्टिनेशंस सेव करें" : "Save Top Destinations"}
                      </>
                    )}
                  </button>
                </div>

                {/* Mode Switcher */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDestMode("auto")}
                    className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      destMode === "auto"
                        ? "border-[#00AA6C] bg-[#EAFBF4]/70"
                        : "border-neutral-200 bg-neutral-50/70 hover:border-neutral-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm text-neutral-900 flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-[#00AA6C]" />
                        {isHi ? "डायनामिक / ऑटो रैंकिंग" : "Auto / Dynamic Ranking"}
                      </span>
                      {destMode === "auto" && (
                        <span className="px-2 py-0.5 rounded-full bg-[#00AA6C] text-white text-[10px] font-bold">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-600 mt-1">
                      {isHi
                        ? "लाइव क्रिएटर्स, अप्रूव्ड ट्रिप्स, बुकिंग और कैंपेन के आधार पर अपने आप रैंक होता है।"
                        : "Automatically ranks states using live Creators, Trips, Bookings & Campaigns."}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDestMode("manual")}
                    className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      destMode === "manual"
                        ? "border-[#00AA6C] bg-[#EAFBF4]/70"
                        : "border-neutral-200 bg-neutral-50/70 hover:border-neutral-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm text-neutral-900 flex items-center gap-1.5">
                        <Sliders className="w-4 h-4 text-[#00AA6C]" />
                        {isHi ? "एडमिन द्वारा चयनित (मैन्युअल)" : "Admin Selected (Manual Order)"}
                      </span>
                      {destMode === "manual" && (
                        <span className="px-2 py-0.5 rounded-full bg-[#00AA6C] text-white text-[10px] font-bold">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-600 mt-1">
                      {isHi
                        ? "होमपेज (8 कार्ड्स) और फ़ुटर (7 लिंक्स) के लिए खुद राज्य चुनें व क्रम तय करें।"
                        : "Pick & reorder your exact states/UTs for Homepage (top 8) & Footer (top 7)."}
                    </p>
                  </button>
                </div>

                {/* Live Active Preview */}
                <div className="space-y-2">
                  <p className="text-xs font-extrabold text-neutral-700 uppercase tracking-wider">
                    {destMode === "auto"
                      ? isHi
                        ? "वर्तमान लाइव रैंकिंग (ऑटो)"
                        : "Currently Live Top 8 Destinations (Dynamic Score)"
                      : isHi
                      ? `चयनित क्रम (${selectedDestinations.length}/10)`
                      : `Selected Custom Order (${selectedDestinations.length}/10)`}
                  </p>

                  {destMode === "auto" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {(data.topDestinationsData?.topDestinations || []).map((st, idx) => (
                        <div
                          key={st.canonicalState}
                          className="p-3 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="font-extrabold text-neutral-900 truncate">
                              #{idx + 1} {st.canonicalState}
                            </p>
                            <p className="text-[11px] text-neutral-500 mt-0.5">
                              {st.creatorsCount} Creators · {st.tripsCount} Trips
                            </p>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                            Score {st.score}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Ordered Selected Chips */}
                      {selectedDestinations.length === 0 ? (
                        <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 p-3 rounded-xl font-semibold">
                          No states selected yet. Click states below to add them to Top Destinations (or keep Auto mode).
                        </p>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {selectedDestinations.map((stateName, idx) => (
                            <div
                              key={stateName}
                              className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1.5 rounded-xl bg-[#EAFBF4] border border-[#00AA6C]/40 text-xs font-bold text-[#004F32]"
                            >
                              <span>#{idx + 1} {stateName}</span>
                              <button
                                type="button"
                                onClick={() => moveAdminDestination(idx, -1)}
                                disabled={idx === 0}
                                className="p-0.5 rounded hover:bg-white/80 disabled:opacity-30 cursor-pointer"
                                title="Move Up"
                              >
                                <ChevronUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => moveAdminDestination(idx, 1)}
                                disabled={idx === selectedDestinations.length - 1}
                                className="p-0.5 rounded hover:bg-white/80 disabled:opacity-30 cursor-pointer"
                                title="Move Down"
                              >
                                <ChevronDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleAdminDestination(stateName)}
                                className="p-0.5 rounded hover:bg-rose-100 text-rose-600 cursor-pointer"
                                title="Remove"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* All 36 States Picker with Live Counts */}
                      <div>
                        <p className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider mb-2">
                          Click any State / UT below to add or remove:
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 max-h-64 overflow-y-auto pr-1">
                          {(data.topDestinationsData?.allStateStats || []).map((st) => {
                            const isPicked = selectedDestinations.includes(st.canonicalState);
                            return (
                              <button
                                key={st.canonicalState}
                                type="button"
                                onClick={() => toggleAdminDestination(st.canonicalState)}
                                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 text-xs ${
                                  isPicked
                                    ? "border-[#00AA6C] bg-[#EAFBF4] text-[#004F32] font-bold"
                                    : "border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800"
                                }`}
                              >
                                <div className="min-w-0">
                                  <p className="truncate font-semibold">{st.canonicalState}</p>
                                  <p className="text-[10px] text-neutral-500">
                                    {st.creatorsCount}C · {st.tripsCount}T
                                  </p>
                                </div>
                                {isPicked ? (
                                  <Check className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Navbar Trending Search Shortcuts Manager */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-black font-display flex items-center gap-2">
                      <Search className="w-4 h-4 text-[#00AA6C]" />
                      {isHi ? "नेविगेशन ट्रेंडिंग खोज शॉर्टकट्स" : "Navbar Trending Search Shortcuts"}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {isHi
                        ? "सर्च बार पर क्लिक करने पर दिखने वाले पॉपुलर डेस्टिनेशन लिंक्स प्रबंधित करें।"
                        : "Customize quick trending destinations shown when users click the top Navbar search box."}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setTrendingNavItems((prev) => [
                          ...prev,
                          { name: "", type: "Featured", href: "/trips" },
                        ])
                      }
                      className="px-3 py-2 rounded-xl border border-neutral-200 hover:bg-neutral-100 text-xs font-bold text-neutral-800 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Shortcut
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveTrendingShortcuts}
                      disabled={savingTrending}
                      className="px-4 py-2 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs inline-flex items-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-50"
                    >
                      {savingTrending ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Saving...
                        </>
                      ) : (
                        <>
                          <Check className="w-3.5 h-3.5" /> Save Shortcuts
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  {trendingNavItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2.5 rounded-2xl bg-neutral-50 border border-neutral-200/80"
                    >
                      <input
                        type="text"
                        placeholder="Title (e.g. Kedarnath Yatra)"
                        value={item.name}
                        onChange={(e) =>
                          setTrendingNavItems((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, name: e.target.value } : row
                            )
                          )
                        }
                        className="sm:col-span-4 px-3 py-2 rounded-xl border border-neutral-200 bg-white font-semibold outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                      <input
                        type="text"
                        placeholder="Category tag (e.g. Trip Circuit)"
                        value={item.type}
                        onChange={(e) =>
                          setTrendingNavItems((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, type: e.target.value } : row
                            )
                          )
                        }
                        className="sm:col-span-3 px-3 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                      <input
                        type="text"
                        placeholder="Target URL (e.g. /trips?q=Kedarnath)"
                        value={item.href}
                        onChange={(e) =>
                          setTrendingNavItems((prev) =>
                            prev.map((row, i) =>
                              i === idx ? { ...row, href: e.target.value } : row
                            )
                          )
                        }
                        className="sm:col-span-4 px-3 py-2 rounded-xl border border-neutral-200 bg-white font-mono text-[11px] outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                      <div className="sm:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setTrendingNavItems((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="p-2 rounded-xl text-rose-600 hover:bg-rose-100 cursor-pointer"
                          title="Remove shortcut"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* State Cards & India Map Media Editor */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-black font-display flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#00AA6C]" />
                      {isHi ? "राज्य कार्ड, फ़ोटो व मैप विवरण एडिटर" : "State Cards, Map Media & Highlights Editor"}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {isHi
                        ? "किसी भी राज्य/UT की कवर फ़ोटो, हब शहर, बेस्ट सीज़न और विवरण बदलें (होमपेज, फ़ुटर और मैप पर अपडेट होगा)।"
                        : "Customize cover photos, hubs, taglines & best season for any of the 36 States/UTs across Homepage, Footer & Map."}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSaveStateOverride(true)}
                      disabled={savingStateCard}
                      className="px-3 py-2 rounded-xl border border-neutral-200 hover:bg-neutral-100 text-xs font-bold text-neutral-700 cursor-pointer disabled:opacity-50"
                    >
                      Reset Default
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveStateOverride(false)}
                      disabled={savingStateCard}
                      className="px-4 py-2 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs inline-flex items-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-50"
                    >
                      {savingStateCard ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Saving...
                        </>
                      ) : (
                        <>
                          <Check className="w-3.5 h-3.5" /> Save State Card
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start text-xs">
                  <div className="lg:col-span-4 space-y-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Select State / Union Territory
                      </label>
                      <select
                        value={editStateName}
                        onChange={(e) => handleSelectEditState(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-neutral-200 bg-neutral-50 font-bold outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      >
                        {(data.topDestinationsData?.allStateStats || []).map((st) => (
                          <option key={st.canonicalState} value={st.canonicalState}>
                            {st.canonicalState} ({st.creatorsCount}C · {st.tripsCount}T)
                          </option>
                        ))}
                      </select>
                    </div>
                    {stateEditImage && (
                      <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
                        <img
                          src={stateEditImage}
                          alt={editStateName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block font-bold text-neutral-700 mb-1">
                        Cover Image URL
                      </label>
                      <input
                        type="url"
                        value={stateEditImage}
                        onChange={(e) => setStateEditImage(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Key Cities / Hubs (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={stateEditHubs}
                        onChange={(e) => setStateEditHubs(e.target.value)}
                        placeholder="Jaipur, Udaipur, Jodhpur"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Best Travel Season
                      </label>
                      <input
                        type="text"
                        value={stateEditSeason}
                        onChange={(e) => setStateEditSeason(e.target.value)}
                        placeholder="Oct – Mar"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-bold text-neutral-700 mb-1">
                        Highlight / Tagline Description
                      </label>
                      <input
                        type="text"
                        value={stateEditHighlight}
                        onChange={(e) => setStateEditHighlight(e.target.value)}
                        placeholder="Forts, desert camps, heritage havelis & royal crafts"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-neutral-50 focus:bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Sitewide Announcement Strip & Maintenance Mode */}
              <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-4">
                  <div>
                    <h3 className="text-base font-extrabold text-black font-display flex items-center gap-2">
                      <Megaphone className="w-4 h-4 text-[#00AA6C]" />
                      {isHi ? "अनाउंसमेंट बार व मेंटेनेंस मोड" : "Sitewide Announcement Bar & Maintenance Mode"}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {isHi
                        ? "पूरी वेबसाइट के टॉप पर ऑफ़र बैनर चलाएं या अपडेट के दौरान मेंटेनेंस स्क्रीन ऑन करें।"
                        : "Broadcast a clickable promotional notice across all pages or toggle Maintenance Mode."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSaveSiteStatus()}
                    disabled={savingSiteStatus}
                    className="px-4 py-2 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs inline-flex items-center gap-1.5 shadow-xs cursor-pointer disabled:opacity-50"
                  >
                    {savingSiteStatus ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Saving...
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" /> Save Site Controls
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                  {/* Announcement Controls */}
                  <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-neutral-900">
                        Top Announcement Strip
                      </span>
                      <button
                        type="button"
                        disabled={savingSiteStatus}
                        onClick={() => {
                          const next = !annEnabled;
                          setAnnEnabled(next);
                          handleSaveSiteStatus({ announcementEnabled: next });
                        }}
                        className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-colors cursor-pointer disabled:opacity-60 ${
                          annEnabled
                            ? "bg-[#00AA6C] text-white"
                            : "bg-neutral-200 text-neutral-700"
                        }`}
                      >
                        {annEnabled ? "ON (Live)" : "OFF"}
                      </button>
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Banner Text (English)
                      </label>
                      <input
                        type="text"
                        value={annText}
                        onChange={(e) => setAnnText(e.target.value)}
                        placeholder="Festive India Yatra Circuits Open • Book Now"
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Banner Text (हिन्दी)
                      </label>
                      <input
                        type="text"
                        value={annTextHi}
                        onChange={(e) => setAnnTextHi(e.target.value)}
                        placeholder="त्योहारी भारत यात्रा बुकिंग शुरू..."
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        CTA Link Path
                      </label>
                      <input
                        type="text"
                        value={annLink}
                        onChange={(e) => setAnnLink(e.target.value)}
                        placeholder="/trips"
                        className="w-full px-3 py-2 rounded-xl border border-neutral-200 bg-white font-mono text-[11px] outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>

                  {/* Maintenance Mode + Change Admin Password */}
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-neutral-900 flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4 text-amber-600" />
                          Public Maintenance Mode
                        </span>
                        <button
                          type="button"
                          disabled={savingSiteStatus}
                          onClick={() => {
                            const next = !maintMode;
                            setMaintMode(next);
                            handleSaveSiteStatus({ maintenanceMode: next });
                          }}
                          className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-colors cursor-pointer disabled:opacity-60 ${
                            maintMode
                              ? "bg-amber-500 text-black"
                              : "bg-neutral-200 text-neutral-700"
                          }`}
                        >
                          {maintMode ? "ENABLED" : "DISABLED"}
                        </button>
                      </div>
                      <input
                        type="text"
                        value={maintMsg}
                        onChange={(e) => setMaintMsg(e.target.value)}
                        placeholder="Maintenance message shown to visitors..."
                        className="w-full px-3 py-2 rounded-xl border border-amber-200 bg-white outline-none focus:ring-2 focus:ring-amber-400"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-800">
                        <span>
                          Public/guest visitors are locked cleanly; logged-in Admin stays unblocked.
                        </span>
                        <Link
                          href="/?previewMaintenance=1"
                          target="_blank"
                          className="font-extrabold text-amber-950 underline inline-flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" /> Preview Visitor Screen →
                        </Link>
                      </div>
                    </div>

                    {/* Change Master Admin Password */}
                    <form
                      onSubmit={handleChangeAdminPassword}
                      className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-2.5"
                    >
                      <p className="font-extrabold text-neutral-900 flex items-center gap-1.5">
                        <KeyRound className="w-4 h-4 text-[#00AA6C]" />
                        {isHi ? "मास्टर एडमिन पासवर्ड बदलें" : "Change Master Admin Password"}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="password"
                          required
                          value={currAdminPass}
                          onChange={(e) => setCurrAdminPass(e.target.value)}
                          placeholder="Current Password"
                          className="px-3 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                        />
                        <input
                          type="password"
                          required
                          minLength={8}
                          value={newAdminPass}
                          onChange={(e) => setNewAdminPass(e.target.value)}
                          placeholder="New Password (8+ chars)"
                          className="px-3 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={changingPass}
                        className="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-black text-white font-bold text-xs cursor-pointer disabled:opacity-50"
                      >
                        {changingPass ? "Updating..." : "Update Master Password"}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      {/* ========================================================================= */}
      {/* MODAL DIALOGS FOR ADDING & EDITING DETAILS */}
      {/* ========================================================================= */}
      {modalType && (
        <div
          onClick={() => {
            setModalType(null);
            setSelectedItem(null);
            setFormError("");
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-neutral-200 relative"
          >
            <button
              type="button"
              onClick={() => {
                setModalType(null);
                setSelectedItem(null);
                setFormError("");
              }}
              aria-label="Close modal"
              className="absolute right-5 top-5 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {formError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* 1. CREATOR FORM (ADD / EDIT) */}
            {(modalType === "add-creator" || modalType === "edit-creator") && (
              <form onSubmit={handleSaveCreator} className="space-y-4">
                <h3 className="text-lg font-black text-neutral-900 font-display">
                  {modalType === "edit-creator" ? "Edit Creator Profile" : "Add New Creator"}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Display Name</label>
                    <input
                      name="displayName"
                      required
                      defaultValue={selectedItem?.displayName || ""}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Email ID</label>
                    <input
                      name="email"
                      type="email"
                      defaultValue={selectedItem?.user?.email || ""}
                      placeholder="creator@travago.in"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Primary Category</label>
                    <select
                      name="primaryCategory"
                      defaultValue={selectedItem?.primaryCategory || "Travel Photographer"}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    >
                      <option value="Travel Photographer">Travel Photographer</option>
                      <option value="Travel Videographer">Travel Videographer</option>
                      <option value="Instagram Reel Creator">Instagram Reel Creator</option>
                      <option value="Drone Videographer">Drone Videographer</option>
                      <option value="UGC Creator">UGC Creator</option>
                      <option value="Travel Influencer">Travel Influencer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Starting Price (₹)</label>
                    <input
                      name="startingPrice"
                      type="number"
                      required
                      defaultValue={selectedItem?.startingPrice ?? ""}
                      placeholder="5000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">City</label>
                    <input
                      name="city"
                      required
                      defaultValue={selectedItem?.city || ""}
                      placeholder="e.g. Jaipur"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">State</label>
                    <input
                      name="state"
                      required
                      defaultValue={selectedItem?.state || ""}
                      placeholder="e.g. Rajasthan"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Instagram Handle</label>
                    <input
                      name="instagramHandle"
                      defaultValue={selectedItem?.instagramHandle || ""}
                      placeholder="@creator"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Instagram Followers</label>
                    <input
                      name="instagramFollowers"
                      type="number"
                      defaultValue={selectedItem?.instagramFollowers ?? ""}
                      placeholder="0"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 mb-1">Bio / Profile Summary</label>
                  <textarea
                    name="bio"
                    rows={3}
                    defaultValue={selectedItem?.bio || ""}
                    placeholder="Short bio and creator portfolio highlights..."
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>
                <div className="flex items-center gap-6 pt-1 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      name="isVerified"
                      defaultChecked={selectedItem?.isVerified || false}
                      className="rounded text-[#00AA6C]"
                    />
                    Verified Badge
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      name="featured"
                      defaultChecked={selectedItem?.featured || false}
                      className="rounded text-[#00AA6C]"
                    />
                    Featured on Home
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-3 rounded-xl bg-[#002D1E] hover:bg-[#00422B] text-white font-extrabold text-xs shadow-md transition-all"
                >
                  {formSubmitting ? "Saving Creator..." : "Save Creator Profile"}
                </button>
              </form>
            )}

            {/* 2. CAMPAIGN FORM (ADD / EDIT) */}
            {(modalType === "add-campaign" || modalType === "edit-campaign") && (
              <form onSubmit={handleSaveCampaign} className="space-y-4">
                <h3 className="text-lg font-black text-neutral-900 font-display">
                  {modalType === "edit-campaign" ? "Edit Campaign" : "Post New Campaign"}
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Campaign Title</label>
                    <input
                      name="title"
                      required
                      defaultValue={selectedItem?.title || ""}
                      placeholder="e.g. Luxury Resort Winter Showcase & Reels"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Destination</label>
                      <input
                        name="destination"
                        required
                        defaultValue={selectedItem?.destination || ""}
                        placeholder="e.g. Goa"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">State</label>
                      <input
                        name="state"
                        required
                        defaultValue={selectedItem?.state || ""}
                        placeholder="e.g. Goa"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Budget (₹)</label>
                      <input
                        name="budget"
                        type="number"
                        required
                        defaultValue={selectedItem?.budget ?? ""}
                        placeholder="25000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Category Required</label>
                      <select
                        name="categoryRequired"
                        defaultValue={selectedItem?.categoryRequired || "Travel Photographer"}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      >
                        <option value="Travel Photographer">Travel Photographer</option>
                        <option value="Travel Videographer">Travel Videographer</option>
                        <option value="Instagram Reel Creator">Instagram Reel Creator</option>
                        <option value="Drone Videographer">Drone Videographer</option>
                        <option value="UGC Creator">UGC Creator</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Deliverables</label>
                    <input
                      name="deliverables"
                      required
                      defaultValue={selectedItem?.deliverables || ""}
                      placeholder="e.g. 2 Cinematic 4K Reels + 15 High-Res Photos"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Campaign Description</label>
                    <textarea
                      name="description"
                      required
                      rows={3}
                      defaultValue={selectedItem?.description || ""}
                      placeholder="Detailed campaign expectations, schedule, and guidelines..."
                      className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Application Deadline</label>
                      <input
                        name="deadline"
                        type="date"
                        required
                        defaultValue={
                          selectedItem?.deadline ||
                          new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0]
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Status</label>
                      <select
                        name="status"
                        defaultValue={selectedItem?.status || "Open"}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      >
                        <option value="Open">Open</option>
                        <option value="Shortlisting">Shortlisting</option>
                        <option value="Filled">Filled</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer font-bold">
                      <input
                        type="checkbox"
                        name="isSponsoredTrip"
                        defaultChecked={selectedItem?.isSponsoredTrip || false}
                        className="rounded text-[#00AA6C]"
                      />
                      Is Sponsored Trip (Free Stay + Food)
                    </label>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-3 rounded-xl bg-[#002D1E] hover:bg-[#00422B] text-white font-extrabold text-xs shadow-md transition-all"
                >
                  {formSubmitting ? "Publishing..." : "Publish Campaign"}
                </button>
              </form>
            )}

            {/* 3. BUSINESS FORM (ADD / EDIT) */}
            {(modalType === "add-business" || modalType === "edit-business") && (
              <form onSubmit={handleSaveBusiness} className="space-y-4">
                <h3 className="text-lg font-black text-neutral-900 font-display">
                  {modalType === "edit-business" ? "Edit Brand Profile" : "Register Brand / Hotel"}
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Company / Brand Name</label>
                    <input
                      name="companyName"
                      required
                      defaultValue={selectedItem?.companyName || ""}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Brand Type</label>
                      <select
                        name="brandType"
                        defaultValue={selectedItem?.brandType || "Hotel & Resort"}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      >
                        <option value="Hotel & Resort">Hotel & Resort</option>
                        <option value="Travel Agency">Travel Agency</option>
                        <option value="Tourism Board">Tourism Board</option>
                        <option value="Cafe/Restaurant">Cafe/Restaurant</option>
                        <option value="Outdoor Brand">Outdoor Brand</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">City</label>
                      <input
                        name="city"
                        required
                        defaultValue={selectedItem?.city || ""}
                        placeholder="e.g. Jaipur"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">State</label>
                      <input
                        name="state"
                        required
                        defaultValue={selectedItem?.state || ""}
                        placeholder="e.g. Rajasthan"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">GSTIN</label>
                      <input
                        name="gstin"
                        defaultValue={selectedItem?.gstin || ""}
                        placeholder="27AAAAA0000A1Z5"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Website URL</label>
                    <input
                      name="website"
                      defaultValue={selectedItem?.website || ""}
                      placeholder="https://brand.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Description</label>
                    <textarea
                      name="description"
                      rows={3}
                      defaultValue={selectedItem?.description || ""}
                      className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer font-bold">
                      <input
                        type="checkbox"
                        name="isVerified"
                        defaultChecked={selectedItem?.isVerified || false}
                        className="rounded text-[#00AA6C]"
                      />
                      Mark as Verified Business
                    </label>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-3 rounded-xl bg-[#002D1E] hover:bg-[#00422B] text-white font-extrabold text-xs shadow-md transition-all"
                >
                  {formSubmitting ? "Saving..." : "Save Brand Profile"}
                </button>
              </form>
            )}

            {/* 4. TRIP FORM (ADD / EDIT) */}
            {(modalType === "add-trip" || modalType === "edit-trip") && (
              <form onSubmit={handleSaveTrip} className="space-y-4">
                <h3 className="text-lg font-black text-neutral-900 font-display">
                  {modalType === "edit-trip" ? "Edit Trip Package" : "Create Curated Trip Package"}
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Package Title</label>
                    <input
                      name="title"
                      required
                      defaultValue={selectedItem?.title || ""}
                      placeholder="e.g. 5-Day Royal Rajasthan Forts & Desert Circuit"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Destination</label>
                      <input
                        name="destination"
                        required
                        defaultValue={selectedItem?.destination || ""}
                        placeholder="e.g. Udaipur & Jodhpur"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">State</label>
                      <input
                        name="state"
                        required
                        defaultValue={selectedItem?.state || ""}
                        placeholder="e.g. Rajasthan"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Duration (Days)</label>
                      <input
                        name="durationDays"
                        type="number"
                        required
                        defaultValue={selectedItem?.durationDays ?? ""}
                        placeholder="5"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Price per person (₹)</label>
                      <input
                        name="price"
                        type="number"
                        required
                        defaultValue={selectedItem?.price ?? ""}
                        placeholder="14999"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Pickup Point</label>
                    <input
                      name="pickupPoint"
                      required
                      defaultValue={selectedItem?.pickupPoint || ""}
                      placeholder="e.g. Jaipur International Airport / Railway Station"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Cover Image URL</label>
                    <input
                      name="coverImage"
                      defaultValue={selectedItem?.coverImage || ""}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Summary Overview</label>
                    <textarea
                      name="summary"
                      rows={2}
                      defaultValue={selectedItem?.summary || ""}
                      className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Inclusions</label>
                      <input
                        name="inclusions"
                        defaultValue={selectedItem?.inclusions || ""}
                        placeholder="e.g. Hotel Stays, AC Cab, Meals"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Exclusions</label>
                      <input
                        name="exclusions"
                        defaultValue={selectedItem?.exclusions || ""}
                        placeholder="e.g. Airfare, Personal expenses"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-3 rounded-xl bg-[#002D1E] hover:bg-[#00422B] text-white font-extrabold text-xs shadow-md transition-all"
                >
                  {formSubmitting ? "Saving..." : "Save Trip Package"}
                </button>
              </form>
            )}

            {/* 5. USER ACCOUNT FORM */}
            {modalType === "add-user" && (
              <form onSubmit={handleSaveUser} autoComplete="off" className="space-y-4">
                <h3 className="text-lg font-black text-neutral-900 font-display">Create User Account</h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Full Legal Name</label>
                    <input
                      name="name"
                      autoComplete="off"
                      required
                      placeholder="e.g. Ramesh Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Email ID</label>
                    <input
                      name="email"
                      type="email"
                      autoComplete="off"
                      required
                      placeholder="user@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Mobile Number (10 digits)</label>
                    <input
                      name="phone"
                      autoComplete="off"
                      placeholder="9876543210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Platform Role</label>
                    <select
                      name="role"
                      defaultValue="traveller"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    >
                      <option value="traveller">traveller</option>
                      <option value="creator">creator</option>
                      <option value="business">business</option>
                      <option value="planner">planner</option>
                      <option value="admin">admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Password</label>
                    <input
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      required
                      minLength={6}
                      placeholder="Enter password (min 6 chars)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-3 rounded-xl bg-[#002D1E] hover:bg-[#00422B] text-white font-extrabold text-xs shadow-md transition-all"
                >
                  {formSubmitting ? "Creating..." : "Create User"}
                </button>
              </form>
            )}

            {/* 6. PRODUCT FORM (ADD / EDIT) */}
            {(modalType === "add-product" || modalType === "edit-product") && (
              <form onSubmit={handleSaveProduct} className="space-y-4">
                <h3 className="text-lg font-black text-neutral-900 font-display">
                  {modalType === "edit-product" ? "Edit Product" : "Add Gear Product"}
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Product Name</label>
                    <input
                      name="name"
                      required
                      defaultValue={selectedItem?.name || ""}
                      placeholder="e.g. 55L Himalayan Expedition Backpack"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Category</label>
                      <select
                        name="category"
                        defaultValue={selectedItem?.category || "Bags"}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      >
                        <option value="Bags">Bags</option>
                        <option value="Footwear">Footwear</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Apparel">Apparel</option>
                        <option value="Accessories">Accessories</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Price (₹)</label>
                      <input
                        name="price"
                        type="number"
                        required
                        defaultValue={selectedItem?.price ?? ""}
                        placeholder="2499"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Store / Affiliate Link</label>
                    <input
                      name="affiliateLink"
                      required
                      defaultValue={selectedItem?.affiliateLink || ""}
                      placeholder="https://amazon.in/... or https://decathlon.in/..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>

                  {/* Image Upload Component with Live Thumbnail */}
                  <div className="space-y-2 p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80">
                    <label className="block font-bold text-neutral-800">Gear Image (File Upload or URL)</label>
                    
                    <div className="flex flex-col sm:flex-row gap-3 items-center">
                      {/* Image Thumbnail Preview */}
                      <div className="w-24 h-24 rounded-2xl bg-white border border-neutral-200 overflow-hidden relative shrink-0 flex items-center justify-center shadow-xs">
                        {productImageUrl || selectedItem?.image ? (
                          <img
                            src={productImageUrl || selectedItem?.image}
                            alt="Preview"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/images/product-default.svg";
                            }}
                          />
                        ) : (
                          <div className="text-center p-2 text-neutral-400 flex flex-col items-center">
                            <ImageIcon className="w-6 h-6 mb-1" />
                            <span className="text-[9px]">No Image</span>
                          </div>
                        )}
                        {uploadingProductImage && (
                          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center text-white">
                            <RefreshCw className="w-5 h-5 animate-spin text-[#34E0A1]" />
                          </div>
                        )}
                      </div>

                      {/* File Upload Button + Alternative URL Input */}
                      <div className="flex-1 space-y-2 w-full">
                        <div>
                          <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#002D1E] hover:bg-[#00422B] text-white text-xs font-bold cursor-pointer transition-all shadow-xs">
                            <Upload className="w-3.5 h-3.5 text-[#34E0A1]" />
                            <span>{uploadingProductImage ? "Uploading Image..." : "Upload Image from Computer"}</span>
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                              onChange={handleProductImageUpload}
                              className="hidden"
                              disabled={uploadingProductImage}
                            />
                          </label>
                          <span className="text-[10px] text-neutral-400 block mt-1">Direct upload to server (PNG, JPG, WEBP, SVG)</span>
                        </div>

                        <div>
                          <input
                            name="image"
                            value={productImageUrl}
                            onChange={(e) => setProductImageUrl(e.target.value)}
                            placeholder="Or paste external image URL: https://..."
                            className="w-full px-3 py-2 rounded-xl border border-neutral-200 bg-white text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Description</label>
                    <textarea
                      name="description"
                      rows={2}
                      defaultValue={selectedItem?.description || ""}
                      placeholder="High-capacity, weatherproof gear item..."
                      className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setModalType(null);
                      setProductImageUrl("");
                    }}
                    className="px-4 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={formSubmitting || uploadingProductImage}
                    className="px-5 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs shadow-md transition-all cursor-pointer disabled:opacity-50"
                  >
                    {formSubmitting ? "Saving..." : "Save Product"}
                  </button>
                </div>
              </form>
            )}

            {/* 7. HERO SLIDE FORM (ADD / EDIT) */}
            {(modalType === "add-slide" || modalType === "edit-slide") && (
              <form onSubmit={handleSaveSlide} className="space-y-4">
                <h3 className="text-lg font-black text-neutral-900 font-display">
                  {modalType === "edit-slide" ? "Edit Hero Banner" : "Add Hero Banner Slide"}
                </h3>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Headline Title</label>
                    <input
                      name="title"
                      required
                      defaultValue={selectedItem?.title || ""}
                      placeholder="e.g. Explore Hidden Spiti Valley Expeditions"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">Subtitle</label>
                    <input
                      name="subtitle"
                      required
                      defaultValue={selectedItem?.subtitle || ""}
                      placeholder="e.g. Verified itineraries, curated stays, and local guidance"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Badge Tag</label>
                      <input
                        name="badge"
                        defaultValue={selectedItem?.badge || ""}
                        placeholder="e.g. Himalayan Circuits"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Sort Order</label>
                      <input
                        name="sortOrder"
                        type="number"
                        defaultValue={selectedItem?.sortOrder ?? ""}
                        placeholder="1"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">High-Res Banner Image URL</label>
                    <input
                      name="image"
                      required
                      defaultValue={selectedItem?.image || ""}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Button Text</label>
                      <input
                        name="ctaText"
                        defaultValue={selectedItem?.ctaText || ""}
                        placeholder="e.g. View Trips"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">Button Link</label>
                      <input
                        name="ctaLink"
                        defaultValue={selectedItem?.ctaLink || ""}
                        placeholder="e.g. /trips"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full py-3 rounded-xl bg-[#002D1E] hover:bg-[#00422B] text-white font-extrabold text-xs shadow-md transition-all"
                >
                  {formSubmitting ? "Saving..." : "Save Hero Slide"}
                </button>
              </form>
            )}

            {/* 8. PLATFORM SETTINGS EDIT FORM */}
            {modalType === "edit-settings" && (() => {
              const currentSettings = data.platformSettings || {
                platformName: "Travago India Technologies Pvt Ltd",
                commissionRate: 10.0,
                creatorEarningsRate: 90.0,
                escrowWindowHours: 48,
                paymentGatewayProvider: "Razorpay Gateway (UPI, Cards & NetBanking)",
                gstin: "27AABCT4920K1Z4",
                headquarters: "402 Horizon Chambers, Nariman Point, Mumbai, MH 400021",
                supportEmail: "support@travago.in",
                supportPhone: "+91 22 4890 3100 (Mon–Sat, 9:00 AM – 8:00 PM IST)",
                touristHelpline: "1363 / 1800-11-1363 (Ministry of Tourism)",
                emergencyHelpline: "Dial 112 (Police / Medical / Fire)",
                railwayHelpline: "Dial 139 (IRCTC / RailMadad)",
                footerDescription: "India's premier marketplace for booking verified travel photographers, drone videographers, multi-day yatra circuits, and sponsored brand campaigns.",
                instagramUrl: "https://instagram.com/travago.india",
                youtubeUrl: "https://youtube.com/@travago-india",
                twitterUrl: "https://x.com/travago_india",
                linkedinUrl: "https://linkedin.com/company/travago-india",
                facebookUrl: "https://facebook.com/travago.india",
                whatsappUrl: "https://wa.me/912248903100",
                copyrightText: "Travago India Technologies Pvt. Ltd. All rights reserved.",
                currency: "INR (₹)",
              };

              return (
                <form onSubmit={handleSaveSettings} className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                    <div>
                      <h3 className="text-lg font-black text-neutral-900 font-display flex items-center gap-2">
                        <Settings className="w-5 h-5 text-[#00AA6C]" /> Edit Platform Parameters & Governance
                      </h3>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Update commission rates, escrow settlement window, corporate tax ID, and emergency helplines.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 text-xs max-h-[65vh] overflow-y-auto pr-1">
                    {/* Financial Parameters */}
                    <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200/80 space-y-3">
                      <h4 className="font-extrabold text-neutral-900 flex items-center gap-1.5 text-xs">
                        <IndianRupee className="w-3.5 h-3.5 text-[#00AA6C]" /> Financial & Escrow Commission
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Marketplace Commission (%)
                          </label>
                          <input
                            name="commissionRate"
                            type="number"
                            step="0.5"
                            min="0"
                            max="50"
                            required
                            defaultValue={currentSettings.commissionRate}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                          <span className="text-[10px] text-neutral-400 mt-0.5 block">Creator gets 100% - Commission</span>
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Escrow Auto-Settlement Window (Hours)
                          </label>
                          <input
                            name="escrowWindowHours"
                            type="number"
                            min="1"
                            max="720"
                            required
                            defaultValue={currentSettings.escrowWindowHours}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                          <span className="text-[10px] text-neutral-400 mt-0.5 block">Time before automatic fund release</span>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-neutral-700 mb-1">
                          Payment Gateway Provider
                        </label>
                        <input
                          name="paymentGatewayProvider"
                          required
                          defaultValue={currentSettings.paymentGatewayProvider}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Trip Package GST Rate (%)
                          </label>
                          <input
                            name="tripGstRate"
                            type="number"
                            step="0.5"
                            min="0"
                            max="28"
                            defaultValue={currentSettings.tripGstRate ?? 5}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Creator Service GST Rate (%)
                          </label>
                          <input
                            name="creatorGstRate"
                            type="number"
                            step="0.5"
                            min="0"
                            max="28"
                            defaultValue={currentSettings.creatorGstRate ?? 18}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Business & Legal Identity */}
                    <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200/80 space-y-3">
                      <h4 className="font-extrabold text-neutral-900 flex items-center gap-1.5 text-xs">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#00AA6C]" /> Legal Identity & Tax
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Registered Business Name
                          </label>
                          <input
                            name="platformName"
                            required
                            defaultValue={currentSettings.platformName}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            GSTIN / Tax ID
                          </label>
                          <input
                            name="gstin"
                            required
                            defaultValue={currentSettings.gstin}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white font-mono outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-neutral-700 mb-1">
                          Corporate Headquarters Address
                        </label>
                        <textarea
                          name="headquarters"
                          rows={2}
                          required
                          defaultValue={currentSettings.headquarters}
                          className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 bg-white text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                        />
                      </div>
                    </div>

                    {/* Official Helplines & Support */}
                    <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200/80 space-y-3">
                      <h4 className="font-extrabold text-neutral-900 flex items-center gap-1.5 text-xs">
                        <Phone className="w-3.5 h-3.5 text-[#00AA6C]" /> Support & Safety Helplines
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Support Email
                          </label>
                          <input
                            name="supportEmail"
                            type="email"
                            required
                            defaultValue={currentSettings.supportEmail}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Support Phone Desk
                          </label>
                          <input
                            name="supportPhone"
                            required
                            defaultValue={currentSettings.supportPhone}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Tourist Safety Helpline
                          </label>
                          <input
                            name="touristHelpline"
                            required
                            defaultValue={currentSettings.touristHelpline}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            National Emergency Number
                          </label>
                          <input
                            name="emergencyHelpline"
                            required
                            defaultValue={currentSettings.emergencyHelpline}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Social Media Links (Footer) */}
                    <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200/80 space-y-3">
                      <h4 className="font-extrabold text-neutral-900 flex items-center gap-1.5 text-xs">
                        <Share2 className="w-3.5 h-3.5 text-[#00AA6C]" /> Social Media Channels (Footer Links)
                      </h4>
                      <p className="text-[11px] text-neutral-500">
                        Update URLs for your official social media handles displayed in the website footer.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1 flex items-center gap-1">
                            <Instagram className="w-3.5 h-3.5 text-rose-500" /> Instagram Profile URL
                          </label>
                          <input
                            name="instagramUrl"
                            defaultValue={currentSettings.instagramUrl || "https://instagram.com/travago.india"}
                            placeholder="https://instagram.com/..."
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1 flex items-center gap-1">
                            <Youtube className="w-3.5 h-3.5 text-red-600" /> YouTube Channel URL
                          </label>
                          <input
                            name="youtubeUrl"
                            defaultValue={currentSettings.youtubeUrl || "https://youtube.com/@travago-india"}
                            placeholder="https://youtube.com/@..."
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1 flex items-center gap-1">
                            <Twitter className="w-3.5 h-3.5 text-black" /> X (Twitter) URL
                          </label>
                          <input
                            name="twitterUrl"
                            defaultValue={currentSettings.twitterUrl || "https://x.com/travago_india"}
                            placeholder="https://x.com/..."
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1 flex items-center gap-1">
                            <Linkedin className="w-3.5 h-3.5 text-blue-600" /> LinkedIn Company URL
                          </label>
                          <input
                            name="linkedinUrl"
                            defaultValue={currentSettings.linkedinUrl || "https://linkedin.com/company/travago-india"}
                            placeholder="https://linkedin.com/company/..."
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1 flex items-center gap-1">
                            <Facebook className="w-3.5 h-3.5 text-blue-700" /> Facebook Page URL
                          </label>
                          <input
                            name="facebookUrl"
                            defaultValue={currentSettings.facebookUrl || "https://facebook.com/travago.india"}
                            placeholder="https://facebook.com/..."
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1 flex items-center gap-1">
                            <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" /> WhatsApp Support Link
                          </label>
                          <input
                            name="whatsappUrl"
                            defaultValue={currentSettings.whatsappUrl || "https://wa.me/912248903100"}
                            placeholder="https://wa.me/..."
                            className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Footer Details & Additional Info */}
                    <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200/80 space-y-3">
                      <h4 className="font-extrabold text-neutral-900 flex items-center gap-1.5 text-xs">
                        <FileText className="w-3.5 h-3.5 text-[#00AA6C]" /> Footer Description & Additional Details
                      </h4>
                      <div>
                        <label className="block font-bold text-neutral-700 mb-1">
                          Footer Brand Description (English)
                        </label>
                        <textarea
                          name="footerDescription"
                          rows={2}
                          defaultValue={currentSettings.footerDescription || "India's premier marketplace for booking verified travel photographers, drone videographers, multi-day yatra circuits, and sponsored brand campaigns."}
                          className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 bg-white text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-neutral-700 mb-1">
                          Footer Brand Description (हिन्दी)
                        </label>
                        <textarea
                          name="footerDescriptionHi"
                          rows={2}
                          defaultValue={currentSettings.footerDescriptionHi || "भारत का प्रमुख ट्रैवल क्रिएटर मार्केटप्लेस और सत्यापित बहु-दिवसीय यात्रा प्लेटफॉर्म।"}
                          className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 bg-white text-xs outline-none focus:ring-2 focus:ring-[#00AA6C]"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Indian Railways Helpline (Footer Card)
                          </label>
                          <input
                            name="railwayHelpline"
                            defaultValue={currentSettings.railwayHelpline || "Dial 139 (IRCTC / RailMadad)"}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-neutral-700 mb-1">
                            Copyright Notice Text
                          </label>
                          <input
                            name="copyrightText"
                            defaultValue={currentSettings.copyrightText || "Travago India Technologies Pvt. Ltd. All rights reserved."}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-neutral-100">
                    <button
                      type="button"
                      onClick={() => setModalType(null)}
                      className="px-4 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="px-5 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                    >
                      {formSubmitting ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Saving...
                        </>
                      ) : (
                        <>
                          <Check className="w-3.5 h-3.5" /> Save Platform Parameters
                        </>
                      )}
                    </button>
                  </div>
                </form>
              );
            })()}

            {/* CREATE COUPON MODAL */}
            {modalType === "add-coupon" && (
              <form onSubmit={handleSaveCoupon} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                  <div>
                    <h3 className="text-lg font-black text-neutral-900 font-display flex items-center gap-2">
                      <Tag className="w-5 h-5 text-[#00AA6C]" /> Create New Discount Coupon
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Configure coupon code, percentage/flat discount, order rules, and usage caps.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-xs max-h-[65vh] overflow-y-auto pr-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Coupon Code <span className="text-rose-500">*</span>
                      </label>
                      <input
                        name="code"
                        required
                        placeholder="e.g. EXPLORE15 or MONSOON1000"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white font-mono uppercase tracking-wider font-bold outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Discount Type <span className="text-rose-500">*</span>
                      </label>
                      <select
                        name="discountType"
                        defaultValue="PERCENTAGE"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white font-bold outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      >
                        <option value="PERCENTAGE">Percentage (%) Off</option>
                        <option value="FIXED">Flat Amount (₹ INR) Off</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Discount Value <span className="text-rose-500">*</span>
                      </label>
                      <input
                        name="discountValue"
                        type="number"
                        min="1"
                        step="any"
                        required
                        placeholder="e.g. 15 for 15% or 500 for ₹500"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Minimum Booking Value (₹)
                      </label>
                      <input
                        name="minOrderValue"
                        type="number"
                        min="0"
                        defaultValue="0"
                        placeholder="0 for no minimum"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Maximum Discount Cap (₹)
                      </label>
                      <input
                        name="maxDiscount"
                        type="number"
                        min="1"
                        placeholder="Leave blank for no limit"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                      <span className="text-[10px] text-neutral-400">Applies mainly to percentage coupons (e.g. max ₹1500 off)</span>
                    </div>

                    <div>
                      <label className="block font-bold text-neutral-700 mb-1">
                        Total Usage Limit
                      </label>
                      <input
                        name="usageLimit"
                        type="number"
                        min="1"
                        defaultValue="100"
                        placeholder="e.g. 100 uses"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-neutral-700 mb-1">
                      Expiry Date (Optional)
                    </label>
                    <input
                      name="expiryDate"
                      type="date"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-neutral-100">
                  <button
                    type="button"
                    onClick={() => setModalType(null)}
                    className="px-4 py-2.5 rounded-xl border border-neutral-200 text-xs font-bold text-neutral-600 hover:bg-neutral-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="px-5 py-2.5 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                  >
                    {formSubmitting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Creating...
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" /> Save & Activate Coupon
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* INSPECT FULL VERIFICATION APPLICATION MODAL */}
            {modalType === "inspect-application" && selectedItem && (
              <div className="space-y-5">
                <div className="flex items-start gap-3.5 pr-8">
                  <img
                    src={
                      selectedItem.profilePhoto ||
                      selectedItem.user?.profilePhoto ||
                      "/images/avatar-default.svg"
                    }
                    alt={selectedItem.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#00AA6C] shrink-0"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                          selectedItem.status === "Approved"
                            ? "bg-[#EAFBF4] text-[#006B43]"
                            : selectedItem.status === "Rejected"
                            ? "bg-rose-100 text-rose-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {selectedItem.type?.toUpperCase()} • {selectedItem.status}
                      </span>
                      {selectedItem.operatorType && (
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                          {selectedItem.operatorType}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-black text-neutral-900 font-display mt-1">
                      {selectedItem.name}
                      {selectedItem.companyOrBrand ? ` — ${selectedItem.companyOrBrand}` : ""}
                    </h3>
                    <p className="text-xs text-neutral-500">
                      Applied on {new Date(selectedItem.createdAt).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1.5">
                    <p className="text-[10px] font-black uppercase text-neutral-500">
                      Contact &amp; Account Info
                    </p>
                    <p><strong>Email:</strong> {selectedItem.email}</p>
                    <p><strong>Phone:</strong> {selectedItem.phone}</p>
                    {selectedItem.emergencyContact && (
                      <p><strong>Emergency Contact:</strong> {selectedItem.emergencyContact}</p>
                    )}
                    {selectedItem.websiteOrSocial && (
                      <p className="break-all">
                        <strong>Web / Social:</strong> {selectedItem.websiteOrSocial}
                      </p>
                    )}
                    {selectedItem.payoutDetails && (
                      <p className="font-mono text-[11px]">
                        <strong className="font-sans">Payout UPI / Bank:</strong> {selectedItem.payoutDetails}
                      </p>
                    )}
                    {selectedItem.user && (
                      <p className="pt-1 border-t border-neutral-200/70 text-neutral-600">
                        <strong>Linked User:</strong> {selectedItem.user.name} ({selectedItem.user.role})
                      </p>
                    )}
                  </div>

                  <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-1.5">
                    <p className="text-[10px] font-black uppercase text-neutral-500">
                      Location, Skills &amp; Experience
                    </p>
                    <p><strong>City &amp; State:</strong> {selectedItem.city}, {selectedItem.state}</p>
                    {selectedItem.address && (
                      <p><strong>Address:</strong> {selectedItem.address}</p>
                    )}
                    <p><strong>Languages:</strong> {selectedItem.languages}</p>
                    <p><strong>Experience:</strong> {selectedItem.experienceYears} Years</p>
                    {selectedItem.expertise && (
                      <p><strong>Expertise / Regions:</strong> {selectedItem.expertise}</p>
                    )}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-xs space-y-1">
                  <p className="text-[10px] font-black uppercase text-neutral-500">
                    Bio / Overview
                  </p>
                  <p className="text-neutral-700 leading-relaxed whitespace-pre-line">
                    {selectedItem.bio}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-white border border-neutral-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-black uppercase text-neutral-500">Primary Document</p>
                        <p className="font-bold text-neutral-900">
                          {selectedItem.documentType} ({selectedItem.documentNumber})
                        </p>
                      </div>
                      {selectedItem.documentImage && (
                        <a
                          href={selectedItem.documentImage}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-bold text-[#006B43] hover:underline inline-flex items-center gap-1"
                        >
                          Open Full <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    {selectedItem.documentImage && (
                      <img
                        src={selectedItem.documentImage}
                        alt="Primary ID Scan"
                        className="w-full h-44 object-cover rounded-xl border border-neutral-200"
                      />
                    )}
                  </div>

                  {(selectedItem.secondaryDocType || selectedItem.secondaryDocImage) && (
                    <div className="p-3.5 rounded-2xl bg-white border border-neutral-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-black uppercase text-neutral-500">Secondary Document</p>
                          <p className="font-bold text-neutral-900">
                            {selectedItem.secondaryDocType || "Supporting Doc"} ({selectedItem.secondaryDocNumber || "N/A"})
                          </p>
                        </div>
                        {selectedItem.secondaryDocImage && (
                          <a
                            href={selectedItem.secondaryDocImage}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] font-bold text-[#006B43] hover:underline inline-flex items-center gap-1"
                          >
                            Open Full <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      {selectedItem.secondaryDocImage && (
                        <img
                          src={selectedItem.secondaryDocImage}
                          alt="Secondary ID Scan"
                          className="w-full h-44 object-cover rounded-xl border border-neutral-200"
                        />
                      )}
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-xs pt-2 border-t border-neutral-100">
                  <label className="block font-bold text-neutral-800">
                    Admin Verification Note / Feedback (Visible to User)
                  </label>
                  <textarea
                    rows={2}
                    value={adminReviewNote}
                    onChange={(e) => setAdminReviewNote(e.target.value)}
                    placeholder="e.g. Aadhaar & MSME certificate verified. Account verified!"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 bg-white outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      reviewPartnerApp(selectedItem.id, "Pending Review", adminReviewNote)
                    }
                    className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs cursor-pointer"
                  >
                    Mark Pending
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      reviewPartnerApp(selectedItem.id, "Rejected", adminReviewNote)
                    }
                    className="px-4 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-xs cursor-pointer"
                  >
                    Reject Request
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      reviewPartnerApp(selectedItem.id, "Approved", adminReviewNote)
                    }
                    className="px-5 py-2 rounded-xl bg-[#00AA6C] hover:bg-[#00925c] text-black font-extrabold text-xs shadow-sm cursor-pointer"
                  >
                    Approve &amp; Verify Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
