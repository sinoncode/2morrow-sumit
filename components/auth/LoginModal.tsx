"use client";

import axios from "axios";
import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";

import ModalLogo from "@/public/images/logo/modal-logo.png";
import Image from "next/image";
export interface LoginData {
  email: string;
  password: string;
  remember: boolean;
}

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: LoginData) => Promise<void>;
  onRegisterClick?: () => void;
  onForgotPasswordClick?: () => void;
}

interface LoginApiErrorResponse {
  message?: string;
  errors?: Record<string, string | string[]>;
}

function getLoginErrorMessage(error: unknown) {
  if (axios.isAxiosError<LoginApiErrorResponse>(error)) {
    const response = error.response?.data;
    if (response?.message) return response.message;

    const firstError = Object.values(response?.errors ?? {})[0];
    if (typeof firstError === "string") return firstError;
    if (Array.isArray(firstError) && firstError[0]) return firstError[0];
  }

  return error instanceof Error
    ? error.message
    : "Unable to log in. Please check your credentials.";
}

export default function LoginModal({
  open,
  onClose,
  onSubmit,
  onRegisterClick,
  onForgotPasswordClick,
}: LoginModalProps) {
  const reduceMotion = useReducedMotion();

  const [form, setForm] = useState<LoginData>({
    email: "",
    password: "",
    remember: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !loading) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, loading, onClose]);

  const updateField = (
    field: keyof LoginData,
    value: string | boolean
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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!form.password) {
      setError("Please enter your password.");
      return;
    }

    try {
      setLoading(true);
      await onSubmit(form);

      setForm({
        email: "",
        password: "",
        remember: true,
      });

      onClose();
    } catch (err) {
      setError(getLoginErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "h-[52px] w-full rounded-xl border border-[#dfeaf2] bg-[#f8fbfd] pl-11 pr-12 text-[15px] text-[#203b60] outline-none transition placeholder:text-[#9aaabd] focus:border-[#5dade2] focus:bg-white focus:ring-4 focus:ring-[#2780c3]/[0.1]";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[#061a30]/60 p-0 backdrop-blur-md sm:p-4 lg:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.3 }}
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !loading
            ) {
              onClose();
            }
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 28,
                    scale: 0.98,
                    filter: "blur(8px)",
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              y: 14,
              scale: 0.99,
              filter: "blur(5px)",
            }}
            transition={{
              duration: reduceMotion ? 0.01 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex h-[100dvh] w-full max-w-[1050px] overflow-hidden bg-white shadow-[0_30px_100px_rgba(0,0,0,0.25)] sm:h-[min(720px,92dvh)] sm:rounded-[26px]"
          >
            {/* LEFT VISUAL PANEL */}
            <aside className="relative hidden w-[40%] shrink-0 overflow-hidden bg-[#0c2854] text-white md:flex md:flex-col md:justify-between">
              <img
                src="/images/login-page.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-[#061a30]/80 via-[#061a30]/35 to-[#061a30]/95" />

              {/* BRAND */}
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
                  Welcome back
                </p>
              </div>

              {/* VISUAL CONTENT */}
              <div className="relative z-10 px-8 pb-10">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md">
                  <ShieldCheck size={22} />
                </div>

                <p className="mb-3 text-[15px] font-bold uppercase tracking-[0.2em] text-[#aed6f1]">
                  Your journey continues
                </p>

                <h2 className="max-w-[340px] font-serif text-[34px] font-semibold leading-[1.12] tracking-[-0.03em]">
                  Your next chapter is waiting for you.
                </h2>

                <p className="mt-5 max-w-[320px] text-[13px] leading-6 text-white/75">
                  Sign in to continue exploring opportunities,
                  manage your life project and keep everything
                  moving forward.
                </p>

                <div className="mt-8 rounded-2xl border border-white/20 bg-white/[0.09] p-4 backdrop-blur-lg">
                  <div className="flex items-center gap-3 text-[13px] text-white/80">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5dade2]/20 text-[#aed6f1]">
                      <LockKeyhole size={15} />
                    </span>

                    <span>Your personal space, always within reach.</span>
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
                    Your personal space
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  aria-label="Close login"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e1eaf2] text-[#203b60] transition hover:bg-[#eff7fc] disabled:opacity-50"
                >
                  <X size={18} />
                </button>
              </header>

              {/* LOGIN FORM */}
              <div className="mx-auto flex w-full max-w-[570px] flex-1 flex-col justify-center px-5 py-9 sm:px-10 lg:px-12">
                <div className="mb-9">
                  <div className="mb-5 flex items-center gap-2">
                    <span className="h-px w-7 bg-[#2780c3]" />

                    <span className="text-[15px] font-bold uppercase tracking-[0.18em] text-[#2780c3]">
                      Welcome back to 2morrow
                    </span>
                  </div>

                  <h1
                    id="login-title"
                    className="font-serif text-[34px] font-semibold leading-tight tracking-[-0.035em] text-[#0c2854] sm:text-[40px]"
                  >
                    Welcome back.
                  </h1>

                  <p className="mt-3 text-[13px] leading-6 text-[#73849a]">
                    Sign in to continue where you left off and
                    explore what comes next.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* EMAIL */}
                  <div>
                    <label
                      htmlFor="login-email"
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
                        id="login-email"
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

                  {/* PASSWORD */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label
                        htmlFor="login-password"
                        className="block text-[15px] font-semibold text-[#263e5c]"
                      >
                        Password
                      </label>

                      <button
                        type="button"
                        onClick={onForgotPasswordClick}
                        className="text-[13px] font-semibold text-[#2780c3] transition hover:text-[#155789] hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <div className="relative">
                      <LockKeyhole
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8190a3]"
                      />

                      <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={form.password}
                        onChange={(event) =>
                          updateField("password", event.target.value)
                        }
                        placeholder="Enter your password"
                        className={inputClass}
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
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8190a3] transition hover:text-[#2780c3]"
                      >
                        {showPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* REMEMBER ME */}
                  <label className="flex cursor-pointer items-center gap-3 pt-1">
                    <input
                      type="checkbox"
                      checked={form.remember}
                      onChange={(event) =>
                        updateField("remember", event.target.checked)
                      }
                      className="h-4 w-4 accent-[#2780c3]"
                    />

                    <span className="text-[13px] text-[#75859a]">
                      Remember me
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

                  {/* LOGIN BUTTON */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#2780c3] to-[#1a5276] px-6 text-[15px] font-semibold text-white shadow-[0_7px_18px_rgba(39,128,195,.2)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(39,128,195,.27)] disabled:cursor-wait disabled:opacity-60"
                  >
                    {loading ? "Signing in..." : "Sign in"}

                    {!loading && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition group-hover:translate-x-0.5">
                        <ArrowRight size={14} />
                      </span>
                    )}
                  </button>

                  {/* REGISTER LINK */}
                  <p className="pt-3 text-center text-[15px] text-[#75859a]">
                    Don&apos;t have an account?{" "}
                    <button
                      type="button"
                      onClick={onRegisterClick}
                      className="font-semibold text-[#2780c3] transition hover:text-[#155789] hover:underline"
                    >
                      Create an account
                    </button>
                  </p>
                </form>

                <div className="mt-9 flex items-center justify-center gap-2 text-[15px] text-[#91a0af]">
                  <ShieldCheck size={14} />
                  Your information is protected and confidential.
                </div>
              </div>
            </main>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}