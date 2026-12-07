"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  UserRound,
  Heart,
  LockKeyhole,
  LogOut,
  Camera,
  Save,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Building2,
  KeyRound,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Home,
} from "lucide-react";
import { toast } from "sonner";

import { authService } from "@/services/auth.service";
import { api } from "@/services/api/api";
import { useAuthStore } from "@/stores/auth.store";
import AuthGuard from "@/components/auth/AuthGuard";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type Tab = "account" | "favourites" | "password";

interface Profile {
  name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
}

interface FavoriteProperty {
  id: number | string;
  title?: string;
  name?: string;
  slug?: string;
  description?: string;
  price?: number | string;
  currency?: string;
  location?: string | {
    city?: string;
    country?: string;
    address?: string;
  };
  city?: string;
  country?: string;
  address?: string;
  image?: string;
  thumbnail?: string;
  images?: Array<string | { url?: string; original_url?: string }>;
  bedrooms?: number;
  bathrooms?: number;
  area?: number | string;
  [key: string]: unknown;
}

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

interface FavoritesResponse {
  data: FavoriteProperty[];
  meta?: Partial<Pagination>;
  links?: {
    next?: string | null;
    prev?: string | null;
  };
}

const DEFAULT_PROFILE: Profile = {
  name: "",
  email: "",
  phone: "",
  avatar: "",
};

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function getProfile(payload: unknown): Profile {
  const response = payload as {
    data?: Profile;
  } & Partial<Profile>;

  const profile = response?.data ?? response;

  return {
    name: profile.name ?? "",
    email: profile.email ?? "",
    phone: profile.phone ?? "",
    avatar: profile.avatar ?? "",
  };
}

function getFavoriteImage(property: FavoriteProperty): string | null {
  if (property.image) return property.image;
  if (property.thumbnail) return property.thumbnail;

  const firstImage = property.images?.[0];

  if (typeof firstImage === "string") return firstImage;

  return firstImage?.original_url ?? firstImage?.url ?? null;
}

function getFavoriteLocation(property: FavoriteProperty): string {
  if (typeof property.location === "string") {
    return property.location;
  }

  if (property.location) {
    return [
      property.location.city,
      property.location.country,
    ].filter(Boolean).join(", ");
  }

  return [
    property.city,
    property.country,
    property.address,
  ].filter(Boolean).join(", ");
}

function getFavoritePrice(property: FavoriteProperty): string {
  if (!property.price) return "Price on request";

  const amount = Number(property.price);

  if (Number.isNaN(amount)) {
    return String(property.price);
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: property.currency || "CHF",
    maximumFractionDigits: 0,
  }).format(amount);
}

/* -------------------------------------------------------------------------- */
/* Sidebar                                                                    */
/* -------------------------------------------------------------------------- */

const sidebarItems: {
  id: Tab;
  label: string;
  description: string;
  icon: typeof UserRound;
}[] = [
  {
    id: "account",
    label: "Account settings",
    description: "Personal information",
    icon: UserRound,
  },
  {
    id: "favourites",
    label: "Favourites",
    description: "Your saved properties",
    icon: Heart,
  },
  {
    id: "password",
    label: "Reset password",
    description: "Manage your password",
    icon: LockKeyhole,
  },
];

/* -------------------------------------------------------------------------- */
/* Main Page                                                                  */
/* -------------------------------------------------------------------------- */

function AccountPageContent() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const [activeTab, setActiveTab] = useState<Tab>("account");
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);

  const [profileLoading, setProfileLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);

  const [favorites, setFavorites] = useState<FavoriteProperty[]>([]);
  const [favoritesLoading, setFavoritesLoading] = useState(false);

  const [pagination, setPagination] = useState<Pagination>({
    current_page: 1,
    last_page: 1,
    per_page: 10,
    total: 0,
  });

  const [passwordForm, setPasswordForm] = useState({
    email: "",
    token: "",
    password: "",
    password_confirmation: "",
  });

  const [passwordLoading, setPasswordLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);

  /* ------------------------------------------------------------------------ */
  /* Fetch Profile                                                            */
  /* ------------------------------------------------------------------------ */

  const fetchProfile = useCallback(async () => {
    try {
      const response = await api.get("/auth/profile");
      const user = getProfile(response.data);

      setProfile(user);

      setPasswordForm((previous) => ({
        ...previous,
        email: user.email,
      }));
    } catch (error) {
      console.error("Profile fetch error:", error);
      toast.error("Unable to load your account information.");
    } finally {
      setProfileLoading(false);
    }
  }, []);

  /* ------------------------------------------------------------------------ */
  /* Update Profile                                                           */
  /* ------------------------------------------------------------------------ */

  const updateProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!profile.name.trim() || !profile.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }

    try {
      setProfileSaving(true);

      const payload = {
        name: profile.name.trim(),
        email: profile.email.trim(),
        phone: profile.phone || null,
        avatar: profile.avatar || null,
      };

      const response = await api.put("/auth/profile", payload);

      setProfile(getProfile(response.data));

      toast.success("Your profile has been updated.");
    } catch (error: unknown) {
      console.error("Profile update error:", error);

      const message =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message;

      toast.error(message || "Unable to update your profile.");
    } finally {
      setProfileSaving(false);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Fetch Favourites                                                         */
  /* ------------------------------------------------------------------------ */

  const fetchFavorites = useCallback(async (page = 1) => {
    try {
      setFavoritesLoading(true);

      const response = await api.get<FavoritesResponse>("/v1/favorites", {
        params: { page },
      });

      const result = response.data;

      setFavorites(Array.isArray(result.data) ? result.data : []);

      setPagination({
        current_page: result.meta?.current_page ?? page,
        last_page: result.meta?.last_page ?? 1,
        per_page: result.meta?.per_page ?? 10,
        total: result.meta?.total ?? result.data?.length ?? 0,
      });
    } catch (error) {
      console.error("Favorites fetch error:", error);
      toast.error("Unable to load your favourite properties.");
    } finally {
      setFavoritesLoading(false);
    }
  }, []);

  /* ------------------------------------------------------------------------ */
  /* Reset Password                                                           */
  /* ------------------------------------------------------------------------ */

  const resetPassword = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!passwordForm.email || !passwordForm.token || !passwordForm.password) {
      toast.error("Please complete all password reset fields.");
      return;
    }

    if (passwordForm.password.length < 8) {
      toast.error("Your password must contain at least 8 characters.");
      return;
    }

    if (
      passwordForm.password !== passwordForm.password_confirmation
    ) {
      toast.error("Your passwords do not match.");
      return;
    }

    try {
      setPasswordLoading(true);

      await authService.resetPassword({
        email: passwordForm.email,
        token: passwordForm.token,
        password: passwordForm.password,
      });

      toast.success("Your password has been reset successfully.");

      setPasswordForm((previous) => ({
        ...previous,
        token: "",
        password: "",
        password_confirmation: "",
      }));
    } catch (error: unknown) {
      console.error("Password reset error:", error);

      const message =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message;

      toast.error(message || "Unable to reset your password.");
    } finally {
      setPasswordLoading(false);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Logout                                                                   */
  /* ------------------------------------------------------------------------ */

  const handleLogout = async () => {
    if (logoutLoading) return;

    try {
      setLogoutLoading(true);

      await logout();

      toast.success("You have been logged out.");
    } catch (error: unknown) {
      console.error("Logout error:", error);

      const message =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message;

      toast.error(message || "Unable to log out. Please try again.");
    } finally {
      setLogoutLoading(false);
      router.replace("/");
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Initial Load                                                             */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    // The profile request updates state after its asynchronous response.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchProfile();
  }, [fetchProfile]);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);

    if (tab === "favourites") {
      void fetchFavorites(1);
    }
  };

  /* ------------------------------------------------------------------------ */
  /* Shared Components                                                        */
  /* ------------------------------------------------------------------------ */

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#2780c3] focus:ring-4 focus:ring-sky-100";

  const labelClass =
    "text-sm font-semibold text-slate-700";

  const primaryButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-xl bg-[#2780c3] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#176da9] disabled:cursor-not-allowed disabled:opacity-60";

  const renderLoading = () => (
    <div className="flex min-h-[300px] items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-[#2780c3]" />
    </div>
  );

  /* ------------------------------------------------------------------------ */
  /* Account Settings Tab                                                     */
  /* ------------------------------------------------------------------------ */

  const renderAccountSettings = () => {
    if (profileLoading) return renderLoading();

    return (
      <div>
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Account settings
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Manage your personal information and how we can reach you.
          </p>
        </div>

        <form id="profile" onSubmit={updateProfile}>
          {/* Avatar */}
          <div className="mb-8 flex flex-wrap items-center gap-5 rounded-2xl border border-slate-100 bg-slate-50/70 p-5">
            <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-sky-100 to-blue-200 text-2xl font-bold text-[#2780c3] ring-4 ring-white shadow-md">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt="Profile avatar"
                  className="h-full w-full object-cover"
                />
              ) : (
                profile.name?.charAt(0)?.toUpperCase() || "U"
              )}
            </div>

            <div>
              <h3 className="font-semibold text-slate-900">
                Profile picture
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Add an image URL for your profile picture.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <Camera size={15} className="text-[#2780c3]" />
                <span className="text-xs font-semibold text-[#2780c3]">
                  Avatar URL
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass}>Full name</label>
              <div className="relative">
                <UserRound className="absolute left-4 top-[25px] h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={profile.name}
                  onChange={(event) =>
                    setProfile({ ...profile, name: event.target.value })
                  }
                  placeholder="Enter your full name"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Email address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-[25px] h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={profile.email}
                  onChange={(event) =>
                    setProfile({ ...profile, email: event.target.value })
                  }
                  placeholder="your@email.com"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Phone number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-[25px] h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="tel"
                  value={profile.phone ?? ""}
                  onChange={(event) =>
                    setProfile({ ...profile, phone: event.target.value })
                  }
                  placeholder="Enter your phone number"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Avatar URL</label>
              <input
                type="url"
                value={profile.avatar ?? ""}
                onChange={(event) =>
                  setProfile({ ...profile, avatar: event.target.value })
                }
                placeholder="https://example.com/avatar.jpg"
                className={inputClass}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <p className="text-xs text-slate-400">
              Your personal information is managed securely.
            </p>

            <button
              type="submit"
              disabled={profileSaving}
              className={primaryButtonClass}
            >
              {profileSaving ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              {profileSaving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    );
  };

  /* ------------------------------------------------------------------------ */
  /* Favourites Tab                                                           */
  /* ------------------------------------------------------------------------ */

  const renderFavoritesTab = () => (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            My favourites
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            All the properties you have saved for later.
          </p>
        </div>

        <span className="rounded-full bg-sky-50 px-4 py-2 text-xs font-bold text-[#2780c3]">
          {pagination.total} Saved properties
        </span>
      </div>

      {favoritesLoading ? (
        renderLoading()
      ) : favorites.length === 0 ? (
        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-5 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-50 text-[#2780c3]">
            <Heart size={27} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            No favourite properties yet
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
            When you save a property, it will appear here so you can easily
            find it again.
          </p>

          <button
            type="button"
            onClick={() => router.push("/real-estate")}
            className={`${primaryButtonClass} mt-6`}
          >
            <Home size={16} />
            Explore properties
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-2">
            {favorites.map((property) => {
              const image = getFavoriteImage(property);
              const title =
                property.title || property.name || "Property";

              return (
                <motion.article
                  key={property.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-100 to-sky-100">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-300">
                        <Building2 size={45} strokeWidth={1.2} />
                      </div>
                    )}

                    <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-rose-500 shadow-md backdrop-blur">
                      <Heart size={17} fill="currentColor" />
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="line-clamp-1 text-base font-bold text-slate-900">
                      {title}
                    </h3>

                    <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin size={14} className="shrink-0 text-[#2780c3]" />
                      <span className="line-clamp-1">
                        {getFavoriteLocation(property) || "Location not available"}
                      </span>
                    </div>

                    <p className="mt-4 text-lg font-bold text-[#2780c3]">
                      {getFavoritePrice(property)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                      {property.bedrooms != null && (
                        <span>{property.bedrooms} Bedrooms</span>
                      )}

                      {property.bathrooms != null && (
                        <span>{property.bathrooms} Bathrooms</span>
                      )}

                      {property.area != null && (
                        <span>{property.area} m²</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        router.push(`/property-details?id=${property.id}`);
                      }}
                      className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-sky-100 py-3 text-sm font-semibold text-[#2780c3] transition-all hover:border-[#2780c3] hover:bg-[#2780c3] hover:text-white"
                    >
                      View property
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <p className="text-xs text-slate-500">
              Page{" "}
              <span className="font-bold text-slate-900">
                {pagination.current_page}
              </span>{" "}
              of{" "}
              <span className="font-bold text-slate-900">
                {pagination.last_page}
              </span>
              {" · "}
              {pagination.total} total properties
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={
                  pagination.current_page <= 1 || favoritesLoading
                }
                onClick={() =>
                  fetchFavorites(pagination.current_page - 1)
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-[#2780c3] hover:text-[#2780c3] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
              </button>

              {Array.from(
                { length: pagination.last_page },
                (_, index) => index + 1,
              )
                .filter((page) => {
                  return (
                    page === 1 ||
                    page === pagination.last_page ||
                    Math.abs(page - pagination.current_page) <= 1
                  );
                })
                .map((page, index, pages) => (
                  <span key={page} className="contents">
                    {index > 0 && page - pages[index - 1] > 1 && (
                      <span className="px-1 text-slate-400">...</span>
                    )}

                    <button
                      type="button"
                      disabled={favoritesLoading}
                      onClick={() => fetchFavorites(page)}
                      className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${
                        pagination.current_page === page
                          ? "bg-[#2780c3] text-white shadow-md shadow-sky-900/15"
                          : "border border-slate-200 text-slate-600 hover:border-[#2780c3] hover:text-[#2780c3]"
                      }`}
                    >
                      {page}
                    </button>
                  </span>
                ))}

              <button
                type="button"
                disabled={
                  pagination.current_page >= pagination.last_page ||
                  favoritesLoading
                }
                onClick={() =>
                  fetchFavorites(pagination.current_page + 1)
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-[#2780c3] hover:text-[#2780c3] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );

  /* ------------------------------------------------------------------------ */
  /* Password Tab                                                             */
  /* ------------------------------------------------------------------------ */

  const renderPasswordTab = () => (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Reset password
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Update your password to keep your account secure.
        </p>
      </div>

      <div className="mb-7 flex items-start gap-3 rounded-2xl border border-sky-100 bg-sky-50/70 p-4">
        <div className="mt-0.5 text-[#2780c3]">
          <AlertCircle size={19} />
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800">
            Password reset token required
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Enter the reset token supplied by your password-reset process.
            This form sends the email, token and new password to your API.
          </p>
        </div>
      </div>

      <form onSubmit={resetPassword} className="max-w-xl space-y-6">
        <div>
          <label className={labelClass}>Email address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-[25px] h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              value={passwordForm.email}
              onChange={(event) =>
                setPasswordForm({
                  ...passwordForm,
                  email: event.target.value,
                })
              }
              placeholder="Enter your email"
              className={`${inputClass} pl-11`}
              required
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Reset token</label>
          <div className="relative">
            <KeyRound className="absolute left-4 top-[25px] h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={passwordForm.token}
              onChange={(event) =>
                setPasswordForm({
                  ...passwordForm,
                  token: event.target.value,
                })
              }
              placeholder="Enter your reset token"
              className={`${inputClass} pl-11`}
              required
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>New password</label>
          <div className="relative">
            <LockKeyhole className="absolute left-4 top-[25px] h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type={showPassword ? "text" : "password"}
              value={passwordForm.password}
              onChange={(event) =>
                setPasswordForm({
                  ...passwordForm,
                  password: event.target.value,
                })
              }
              placeholder="Enter your new password"
              className={`${inputClass} pl-11 pr-12`}
              minLength={8}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#2780c3]"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <div>
          <label className={labelClass}>Confirm new password</label>
          <div className="relative">
            <LockKeyhole className="absolute left-4 top-[25px] h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type={showConfirmation ? "text" : "password"}
              value={passwordForm.password_confirmation}
              onChange={(event) =>
                setPasswordForm({
                  ...passwordForm,
                  password_confirmation: event.target.value,
                })
              }
              placeholder="Confirm your new password"
              className={`${inputClass} pl-11 pr-12`}
              required
            />

            <button
              type="button"
              onClick={() => setShowConfirmation(!showConfirmation)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#2780c3]"
              aria-label={
                showConfirmation ? "Hide password" : "Show password"
              }
            >
              {showConfirmation ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={passwordLoading}
          className={primaryButtonClass}
        >
          {passwordLoading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <LockKeyhole size={16} />
          )}
          {passwordLoading ? "Updating..." : "Update password"}
        </button>
      </form>
    </div>
  );

  /* ------------------------------------------------------------------------ */
  /* Render                                                                   */
  /* ------------------------------------------------------------------------ */

  return (
    <main className="min-h-screen bg-[#f5f8fc] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-9"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#2780c3]">
            Your personal space
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#142e4f] sm:text-4xl">
            Account settings
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500">
            Manage your account, keep track of your favourite properties
            and update your security preferences.
          </p>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_12px_40px_rgba(11,29,51,0.05)]"
          >
            <div className="border-b border-slate-100 px-4 py-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                Account menu
              </p>

              <p className="mt-2 truncate text-sm font-bold text-slate-900">
                {profile.name || "My account"}
              </p>

              <p className="mt-1 truncate text-xs text-slate-500">
                {profile.email}
              </p>
            </div>

            <nav className="mt-3 space-y-1" aria-label="Account navigation">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTabChange(item.id)}
                    aria-current={active ? "page" : undefined}
                    className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-all duration-300 ${
                      active
                        ? "bg-[#2780c3] text-white shadow-lg shadow-sky-900/15"
                        : "text-slate-600 hover:bg-sky-50 hover:text-[#2780c3]"
                    }`}
                  >
                    <Icon
                      size={19}
                      className={
                        active
                          ? "text-white"
                          : "text-slate-400 group-hover:text-[#2780c3]"
                      }
                    />

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">
                        {item.label}
                      </span>

                      <span
                        className={`mt-0.5 block text-[11px] ${
                          active ? "text-sky-100" : "text-slate-400"
                        }`}
                      >
                        {item.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={handleLogout}
                disabled={logoutLoading}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-rose-600 transition-all duration-300 hover:bg-rose-50 disabled:opacity-50"
              >
                {logoutLoading ? (
                  <Loader2 size={19} className="animate-spin" />
                ) : (
                  <LogOut size={19} />
                )}

                <span className="text-sm font-semibold">
                  {logoutLoading ? "Logging out..." : "Logout"}
                </span>
              </button>
            </div>
          </motion.aside>

          {/* Content */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="min-h-[550px] rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_12px_40px_rgba(11,29,51,0.05)] sm:p-8 lg:p-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {activeTab === "account" && renderAccountSettings()}
                {activeTab === "favourites" && renderFavoritesTab()}
                {activeTab === "password" && renderPasswordTab()}
              </motion.div>
            </AnimatePresence>
          </motion.section>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
          <CheckCircle2 size={14} className="text-emerald-500" />
          Your account information is handled securely.
        </div>
      </div>
    </main>
  );
}

export default function AccountPage() {
  return (
    <AuthGuard>
      <AccountPageContent />
    </AuthGuard>
  );
}