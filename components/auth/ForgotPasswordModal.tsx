"use client";

import axios from "axios";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  LoaderCircle,
  Mail,
  X,
} from "lucide-react";

import { authService } from "@/services/auth.service";

interface ForgotPasswordModalProps {
  open: boolean;
  onClose: () => void;
  onBackToLogin: () => void;
}

interface ForgotPasswordErrorResponse {
  message?: string;
  errors?: Record<string, string | string[]>;
}

function getForgotPasswordErrorMessage(error: unknown) {
  if (axios.isAxiosError<ForgotPasswordErrorResponse>(error)) {
    const response = error.response?.data;
    if (response?.message) return response.message;

    const firstError = Object.values(response?.errors ?? {})[0];
    if (typeof firstError === "string") return firstError;
    if (Array.isArray(firstError) && firstError[0]) return firstError[0];
  }

  return "We couldn't send the reset instructions. Please try again.";
}

export default function ForgotPasswordModal({
  open,
  onClose,
  onBackToLogin,
}: ForgotPasswordModalProps) {
  const reduceMotion = useReducedMotion();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const closeModal = useCallback(() => {
    setEmail("");
    setError("");
    setSent(false);
    onClose();
  }, [onClose]);

  const backToLogin = useCallback(() => {
    setEmail("");
    setError("");
    setSent(false);
    onBackToLogin();
  }, [onBackToLogin]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const normalizedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      await authService.forgotPassword(normalizedEmail);
      setSent(true);
    } catch (requestError: unknown) {
      setError(getForgotPasswordErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[160] flex items-center justify-center bg-[#061a30]/60 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.01 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !loading) {
              closeModal();
            }
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="forgot-password-title"
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{
              duration: reduceMotion ? 0.01 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-[0_30px_100px_rgba(0,0,0,0.25)] sm:p-8"
          >
            <button
              type="button"
              onClick={closeModal}
              disabled={loading}
              aria-label="Close forgot password dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50"
            >
              <X size={18} />
            </button>

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#2780c3]">
              {sent ? <CheckCircle2 size={22} /> : <Mail size={22} />}
            </div>

            <h2
              id="forgot-password-title"
              className="text-2xl font-semibold tracking-tight text-[#0c2854]"
            >
              {sent ? "Check your email" : "Forgot your password?"}
            </h2>

            {sent ? (
              <div className="mt-3" role="status">
                <p className="text-sm leading-6 text-slate-600">
                  If an account exists for{" "}
                  <span className="font-semibold text-slate-800">{email.trim()}</span>,
                  password reset instructions will be sent to it.
                </p>
                <button
                  type="button"
                  onClick={backToLogin}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2780c3] transition hover:text-[#155789]"
                >
                  <ArrowLeft size={16} />
                  Back to login
                </button>
              </div>
            ) : (
              <>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Enter your email address and we&apos;ll send you instructions to
                  reset your password.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="forgot-password-email"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Email address
                    </label>
                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        id="forgot-password-email"
                        type="email"
                        autoComplete="email"
                        autoFocus
                        required
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          setError("");
                        }}
                        placeholder="you@example.com"
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#5dade2] focus:bg-white focus:ring-4 focus:ring-[#2780c3]/10"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-sm text-red-600" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2780c3] px-4 text-sm font-semibold text-white transition hover:bg-[#216fa8] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading && <LoaderCircle size={17} className="animate-spin" />}
                    {loading ? "Sending instructions..." : "Send reset instructions"}
                  </button>
                </form>

                <button
                  type="button"
                  onClick={backToLogin}
                  disabled={loading}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-[#2780c3] disabled:opacity-50"
                >
                  <ArrowLeft size={16} />
                  Back to login
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
