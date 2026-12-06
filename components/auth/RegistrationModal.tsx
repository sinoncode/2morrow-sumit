"use client";

import axios from "axios";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  User,
  X,
} from "lucide-react";
import type { OtpVerificationPayload } from "@/types/auth.types";

import ModalLogo from "@/public/images/logo/modal-logo.png";
import Image from "next/image";

export interface RegistrationData {
  name: string;
  email: string;
  phone: string;
  password: string;
  password_confirmation: string;
}

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: RegistrationData) => Promise<void>;
  onVerifyOtp: (data: OtpVerificationPayload) => Promise<void>;
  onVerified: () => void;
  onLoginClick?: () => void;
}

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string | string[]>;
}

function getErrorMessage(error: unknown, fallback: string) {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const response = error.response?.data;
    if (response?.message) return response.message;

    const firstError = Object.values(response?.errors ?? {})[0];
    if (typeof firstError === "string") return firstError;
    if (Array.isArray(firstError) && firstError[0]) return firstError[0];
  }

  return error instanceof Error ? error.message : fallback;
}

export default function RegistrationModal({
  open,
  onClose,
  onSubmit,
  onVerifyOtp,
  onVerified,
  onLoginClick,
}: RegistrationModalProps) {
  const reduceMotion = useReducedMotion();

  const [form, setForm] = useState<RegistrationData>({
    name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });

  const [step, setStep] = useState<"register" | "otp" | "success">("register");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const closeModal = useCallback(() => {
    setStep("register");
    setOtp(["", "", "", "", "", ""]);
    setForm({
      name: "",
      email: "",
      phone: "",
      password: "",
      password_confirmation: "",
    });
    setAcceptedTerms(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setError("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: WindowEventMap["keydown"]) => {
      if (event.key === "Escape" && !loading) {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, loading, closeModal]);

  useEffect(() => {
    if (!open || step !== "success") return;

    const timeout = window.setTimeout(() => {
      closeModal();
      onVerified();
    }, 1400);

    return () => window.clearTimeout(timeout);
  }, [open, step, closeModal, onVerified]);

  const updateField = (
    field: keyof RegistrationData,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (form.name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (form.password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.password_confirmation) {
      setError("Your passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the terms and conditions.");
      return;
    }

    try {
      setLoading(true);
      await onSubmit(form);
      setStep("otp");
      setOtp(["", "", "", "", "", ""]);
      setError("");
      window.setTimeout(() => otpInputRefs.current[0]?.focus(), 0);
    } catch (err) {
      setError(getErrorMessage(err, "Registration failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 6);
    if (!digits) {
      setOtp((previous) =>
        previous.map((digit, currentIndex) =>
          currentIndex === index ? "" : digit
        )
      );
      setError("");
      return;
    }

    setOtp((previous) => {
      const next = [...previous];
      digits.split("").forEach((digit, digitIndex) => {
        const targetIndex = index + digitIndex;
        if (targetIndex < next.length) next[targetIndex] = digit;
      });
      return next;
    });

    const nextFocus = Math.min(index + digits.length, otp.length - 1);
    otpInputRefs.current[nextFocus]?.focus();
    setError("");
  };

  const handleOtpPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const digits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!digits) return;

    event.preventDefault();
    setOtp(
      digits
        .split("")
        .concat(Array.from({ length: 6 - digits.length }, () => ""))
    );
    otpInputRefs.current[Math.min(digits.length, 5)]?.focus();
    setError("");
  };

  const handleOtpKeyDown = (
    index: number,
    event: ReactKeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < otp.length - 1) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerifyOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const code = otp.join("");
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the complete 6-digit code.");
      return;
    }

    try {
      setLoading(true);
      await onVerifyOtp({
        identifier: form.email.trim(),
        type: "email",
        otp: code,
      });
      setStep("success");
    } catch (err) {
      setError(getErrorMessage(err, "OTP verification failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "h-[52px] w-full rounded-xl border border-[#dfeaf2] bg-[#f8fbfd] pl-11 pr-4 text-[15px] text-[#203b60] outline-none transition placeholder:text-[#9aaabd] focus:border-[#5dade2] focus:bg-white focus:ring-4 focus:ring-[#2780c3]/[0.1]";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[#061a30]/60 p-0 backdrop-blur-md sm:p-4 lg:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.25 }}
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !loading
            ) {
              closeModal();
            }
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-title"
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 24,
                    scale: 0.985,
                    filter: "blur(8px)",
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{
              duration: reduceMotion ? 0.01 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex h-[100dvh] w-full max-w-[1050px] overflow-hidden bg-white shadow-[0_30px_100px_rgba(0,0,0,0.25)] sm:h-[min(760px,92dvh)] sm:rounded-[26px]"
          >
            {/* LEFT VISUAL PANEL */}
            <aside className="relative hidden w-[40%] shrink-0 overflow-hidden bg-[#0c2854] text-white md:flex md:flex-col md:justify-between">
              <img
                src="/images/registration-image.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-[#061a30]/85 via-[#061a30]/45 to-[#061a30]/95" />

              <div className="relative z-10 px-8 pt-9">
                 <Image 
                               src={ModalLogo}
                               alt=""
                               sizes="(max-width: 100px) 20vw, 44vw"
                               className="h-20 w-auto sm:h-20"
                               />
                {/* <p className="text-xl font-semibold tracking-tight text-white">
                  2morrow
                </p> */}
                <p className="mt-1 text-[15px] font-semibold uppercase tracking-[0.22em] text-[#aed6f1]">
                  Your next chapter
                </p>
              </div>

              <div className="relative z-10 px-8 pb-10">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md">
                  <User size={22} />
                </div>

                <p className="mb-3 text-[15px] font-bold uppercase tracking-[0.2em] text-[#aed6f1]">
                  Begin your journey
                </p>

                <h2 className="max-w-[340px] font-serif text-[34px] font-semibold leading-[1.12] tracking-[-0.03em]">
                  A new life begins with a new possibility.
                </h2>

                <p className="mt-5 max-w-[320px] text-[13px] leading-6 text-white/75">
                  Create your account and take the first step
                  towards discovering the right opportunities
                  for your next chapter.
                </p>

                <div className="mt-8 rounded-2xl border border-white/20 bg-white/[0.09] p-4 backdrop-blur-lg">
                  <div className="flex items-center gap-3 text-[13px] text-white/80">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5dade2]/20 text-[#aed6f1]">
                      <Check size={15} />
                    </span>
                    <span>A personal space for your life project.</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT FORM PANEL */}
            <main className="flex min-w-0 flex-1 flex-col overflow-y-auto">
              <header className="flex shrink-0 items-center justify-between border-b border-[#e9f0f5] px-5 py-4 sm:px-8 sm:py-5">
                <div>
                  <p className="text-[13px] font-semibold text-[#2780c3]">
                    2morrow
                  </p>
                  <p className="mt-0.5 text-[15px] text-[#8b9aab]">
                    Create your account
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  aria-label="Close registration"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e1eaf2] text-[#203b60] transition hover:bg-[#eff7fc] disabled:opacity-50"
                >
                  <X size={18} />
                </button>
              </header>

              <div className="mx-auto flex w-full max-w-[570px] flex-1 flex-col justify-center px-5 py-8 sm:px-10 lg:px-12">
                <AnimatePresence mode="wait" initial={false}>
                  {step === "register" ? (
                    <motion.div
                      key="register"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: reduceMotion ? 0.01 : 0.22 }}
                      className="w-full"
                    >
                <div className="mb-7">
                  <div className="mb-5 flex items-center gap-2">
                    <span className="h-px w-7 bg-[#2780c3]" />
                    <span className="text-[15px] font-bold uppercase tracking-[0.18em] text-[#2780c3]">
                      Get started with 2morrow
                    </span>
                  </div>

                  <h1
                    id="registration-title"
                    className="font-serif text-[32px] font-semibold leading-tight tracking-[-0.035em] text-[#0c2854] sm:text-[38px]"
                  >
                    Create your account
                  </h1>

                  <p className="mt-3 text-[13px] leading-6 text-[#73849a]">
                    Tell us a little about yourself and start
                    planning your next chapter.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* FULL NAME */}
                  <div>
                    <label
                      htmlFor="register-name"
                      className="mb-2 block text-[15px] font-semibold text-[#263e5c]"
                    >
                      Full name
                    </label>

                    <div className="relative">
                      <User
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8190a3]"
                      />
                      <input
                        id="register-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        placeholder="Enter your full name"
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label
                      htmlFor="register-email"
                      className="mb-2 block text-[15px] font-semibold text-[#263e5c]"
                    >
                      Email address
                    </label>

                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8190a3]"
                      />
                      <input
                        id="register-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        placeholder="you@example.com"
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>

                  {/* PHONE */}
                  <div>
                    <label
                      htmlFor="register-phone"
                      className="mb-2 block text-[15px] font-semibold text-[#263e5c]"
                    >
                      Phone number
                    </label>

                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8190a3]"
                      />
                      <input
                        id="register-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(event) =>
                          updateField("phone", event.target.value)
                        }
                        placeholder="+1 555 123 4567"
                        className={inputClass}
                        required
                      />
                    </div>
                  </div>

                  {/* PASSWORD */}
                  <div>
                    <label
                      htmlFor="register-password"
                      className="mb-2 block text-[15px] font-semibold text-[#263e5c]"
                    >
                      Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8190a3]"
                      />
                      <input
                        id="register-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={form.password}
                        onChange={(event) =>
                          updateField("password", event.target.value)
                        }
                        placeholder="Minimum 8 characters"
                        className={`${inputClass} pr-12`}
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword((previous) => !previous)
                        }
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8190a3] hover:text-[#2780c3]"
                      >
                        {showPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* CONFIRM PASSWORD */}
                  <div>
                    <label
                      htmlFor="register-confirm-password"
                      className="mb-2 block text-[15px] font-semibold text-[#263e5c]"
                    >
                      Confirm password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8190a3]"
                      />
                      <input
                        id="register-confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={form.password_confirmation}
                        onChange={(event) =>
                          updateField(
                            "password_confirmation",
                            event.target.value
                          )
                        }
                        placeholder="Re-enter your password"
                        className={`${inputClass} pr-12`}
                        required
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword((previous) => !previous)
                        }
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8190a3] hover:text-[#2780c3]"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* TERMS */}
                  <label className="flex cursor-pointer items-start gap-3 pt-1">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(event) =>
                        setAcceptedTerms(event.target.checked)
                      }
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#2780c3]"
                    />

                    <span className="text-[13px] leading-5 text-[#75859a]">
                      I agree to the{" "}
                      <a
                        href="/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#2780c3] hover:underline"
                      >
                        Terms and Conditions
                      </a>{" "}
                      and{" "}
                      <a
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#2780c3] hover:underline"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>

                  {/* ERROR */}
                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-100 bg-red-50 px-3 py-2.5 text-[15px] text-red-700"
                    >
                      {error}
                    </p>
                  )}

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group mt-2 inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#2780c3] to-[#1a5276] px-6 text-[15px] font-semibold text-white shadow-[0_7px_18px_rgba(39,128,195,.2)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(39,128,195,.27)] disabled:cursor-wait disabled:opacity-60"
                  >
                    {loading ? "Creating account..." : "Create account"}

                    {!loading && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition group-hover:translate-x-0.5">
                        <ArrowRight size={14} />
                      </span>
                    )}
                  </button>

                  {/* LOGIN LINK */}
                  <p className="pt-2 text-center text-[15px] text-[#75859a]">
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        closeModal();
                        onLoginClick?.();
                      }}
                      className="font-semibold text-[#2780c3] hover:underline"
                    >
                      Login
                    </button>
                  </p>
                </form>

                <div className="mt-7 flex items-center justify-center gap-2 text-[15px] text-[#91a0af]">
                  <LockKeyhole size={13} />
                  Your information is kept secure and confidential.
                </div>
                    </motion.div>
                  ) : step === "otp" ? (
                    <motion.div
                      key="otp"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: reduceMotion ? 0.01 : 0.22 }}
                      className="w-full"
                    >
                      <div className="mb-8">
                        <div className="mb-5 flex items-center gap-2">
                          <span className="h-px w-7 bg-[#2780c3]" />
                          <span className="text-[15px] font-bold uppercase tracking-[0.18em] text-[#2780c3]">
                            Email verification
                          </span>
                        </div>
                        <h1
                          id="registration-title"
                          className="font-serif text-[32px] font-semibold leading-tight tracking-[-0.035em] text-[#0c2854] sm:text-[38px]"
                        >
                          Check your email
                        </h1>
                        <p className="mt-3 text-[13px] leading-6 text-[#73849a]">
                          Enter the 6-digit code we sent to{" "}
                          <span className="font-semibold text-[#203b60]">
                            {form.email}
                          </span>
                          .
                        </p>
                      </div>

                      <form onSubmit={handleVerifyOtp} className="space-y-6">
                        <div
                          className="flex justify-between gap-2 sm:gap-3"
                          role="group"
                          aria-label="6-digit verification code"
                        >
                          {otp.map((digit, index) => (
                            <input
                              key={index}
                              ref={(element) => {
                                otpInputRefs.current[index] = element;
                              }}
                              type="text"
                              inputMode="numeric"
                              autoComplete={index === 0 ? "one-time-code" : "off"}
                              pattern="[0-9]*"
                              maxLength={6}
                              aria-label={`Digit ${index + 1} of 6`}
                              value={digit}
                              onChange={(event) =>
                                handleOtpChange(index, event.target.value)
                              }
                              onKeyDown={(event) =>
                                handleOtpKeyDown(index, event)
                              }
                              onPaste={handleOtpPaste}
                              className="h-14 min-w-0 flex-1 rounded-xl border border-[#dfeaf2] bg-[#f8fbfd] text-center text-xl font-semibold text-[#203b60] outline-none transition focus:border-[#5dade2] focus:bg-white focus:ring-4 focus:ring-[#2780c3]/[0.1]"
                            />
                          ))}
                        </div>

                        {error && (
                          <p
                            role="alert"
                            className="rounded-lg border border-red-100 bg-red-50 px-3 py-2.5 text-[15px] text-red-700"
                          >
                            {error}
                          </p>
                        )}

                        <button
                          type="submit"
                          disabled={loading}
                          className="group inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#2780c3] to-[#1a5276] px-6 text-[13px] font-semibold text-white shadow-[0_7px_18px_rgba(39,128,195,.2)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(39,128,195,.27)] disabled:cursor-wait disabled:opacity-60"
                        >
                          {loading ? "Verifying code..." : "Verify email"}
                          {!loading && (
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition group-hover:translate-x-0.5">
                              <ArrowRight size={14} />
                            </span>
                          )}
                        </button>
                      </form>

                      <button
                        type="button"
                        onClick={() => {
                          setStep("register");
                          setOtp(["", "", "", "", "", ""]);
                          setError("");
                        }}
                        disabled={loading}
                        className="mt-5 w-full text-center text-[15px] font-semibold text-[#2780c3] hover:underline disabled:opacity-50"
                      >
                        Back to registration
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: reduceMotion ? 0.01 : 0.28 }}
                      className="w-full py-10 text-center"
                      role="status"
                    >
                      <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check size={30} />
                      </span>
                      <h1
                        id="registration-title"
                        className="font-serif text-[32px] font-semibold leading-tight tracking-[-0.035em] text-[#0c2854] sm:text-[38px]"
                      >
                        Email verified
                      </h1>
                      <p className="mt-3 text-[13px] leading-6 text-[#73849a]">
                        Your account is ready. Taking you home...
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </main>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}