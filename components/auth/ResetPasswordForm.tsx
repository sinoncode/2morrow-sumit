"use client";

import axios from "axios";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  Clock3,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
} from "lucide-react";

import { authService } from "@/services/auth.service";

const IDLE_TIMEOUT_MS = 3 * 60 * 1000;
const IDLE_TIMEOUT_SECONDS = IDLE_TIMEOUT_MS / 1000;

interface ResetPasswordFormProps {
  initialEmail: string;
  initialToken: string;
}

interface ResetPasswordErrorResponse {
  message?: string;
  errors?: Record<string, string | string[]>;
}

function getResetPasswordErrorMessage(error: unknown) {
  if (axios.isAxiosError<ResetPasswordErrorResponse>(error)) {
    const response = error.response?.data;
    if (response?.message) return response.message;

    const firstError = Object.values(response?.errors ?? {})[0];
    if (typeof firstError === "string") return firstError;
    if (Array.isArray(firstError) && firstError[0]) return firstError[0];
  }

  return "We couldn't reset your password. Check your details and try again.";
}

export default function ResetPasswordForm({
  initialEmail,
  initialToken,
}: ResetPasswordFormProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(
    IDLE_TIMEOUT_SECONDS,
  );
  const hasResetCredentials = Boolean(initialEmail.trim() && initialToken.trim());

  useEffect(() => {
    let redirectTimeout: number;
    let idleDeadline = Date.now() + IDLE_TIMEOUT_MS;
    let lastActivityAt = 0;

    const resetIdleTimer = () => {
      idleDeadline = Date.now() + IDLE_TIMEOUT_MS;
      window.clearTimeout(redirectTimeout);
      redirectTimeout = window.setTimeout(
        () => router.replace("/"),
        IDLE_TIMEOUT_MS,
      );
    };

    const handleActivity = () => {
      const now = Date.now();
      if (now - lastActivityAt < 1000) return;

      lastActivityAt = now;
      resetIdleTimer();
    };

    resetIdleTimer();

    const countdownInterval = window.setInterval(() => {
      setSecondsRemaining(
        Math.max(0, Math.ceil((idleDeadline - Date.now()) / 1000)),
      );
    }, 1000);

    const activityEvents: Array<keyof WindowEventMap> = [
      "pointerdown",
      "pointermove",
      "keydown",
      "touchstart",
      "scroll",
      "input",
    ];

    activityEvents.forEach((eventName) => {
      window.addEventListener(eventName, handleActivity, { passive: true });
    });

    return () => {
      window.clearTimeout(redirectTimeout);
      window.clearInterval(countdownInterval);
      activityEvents.forEach((eventName) => {
        window.removeEventListener(eventName, handleActivity);
      });
    };
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const normalizedEmail = initialEmail.trim();
    const normalizedToken = initialToken.trim();

    if (!normalizedEmail || !normalizedToken) {
      setError("This reset link is incomplete. Open the full link from your email.");
      return;
    }

    if (!password) {
      setError("Enter your new password.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== passwordConfirmation) {
      setError("Your passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      await authService.resetPassword({
        email: normalizedEmail,
        token: normalizedToken,
        password,
      });
      setComplete(true);
    } catch (requestError: unknown) {
      setError(getResetPasswordErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const timeRemaining = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return (
    <div className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-[#f5f8fc] px-4 py-10 sm:px-6">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0.01 : 0.35 }}
        className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_20px_60px_rgba(11,29,51,0.08)] sm:p-10"
      >
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold tracking-wide text-[#2780c3]">
              2morrow
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#0c2854]">
              {complete
                ? "Password updated"
                : hasResetCredentials
                  ? "Choose a new password"
                  : "Invalid reset link"}
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {complete
                ? "Your password has been reset successfully."
                : hasResetCredentials
                  ? "Set a new password to secure your account."
                  : "This reset link is incomplete or invalid. Open the full link from your password reset email."}
            </p>
          </div>
          <div
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-slate-50 px-3 py-2 text-xs font-semibold tabular-nums text-slate-500"
            aria-label={`Redirecting home after inactivity in ${timeRemaining}`}
            title="The timer resets when you interact with this page"
          >
            <Clock3 size={14} />
            <span>{timeRemaining}</span>
          </div>
        </div>

        {complete ? (
          <div
            className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm leading-6 text-emerald-800"
            role="status"
          >
            <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
            <p>Your new password is ready to use. You can close this page.</p>
          </div>
        ) : !hasResetCredentials ? (
          <div
            className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-sm leading-6 text-amber-800"
            role="alert"
          >
            The email and reset token are missing from this link.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="reset-password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                New password
              </label>
              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="reset-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 8 characters"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#5dade2] focus:bg-white focus:ring-4 focus:ring-[#2780c3]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:text-[#2780c3]"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="reset-password-confirmation"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Confirm new password
              </label>
              <div className="relative">
                <LockKeyhole
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="reset-password-confirmation"
                  type={showConfirmation ? "text" : "password"}
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={passwordConfirmation}
                  onChange={(event) =>
                    setPasswordConfirmation(event.target.value)
                  }
                  placeholder="Enter your password again"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#5dade2] focus:bg-white focus:ring-4 focus:ring-[#2780c3]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmation((value) => !value)}
                  aria-label={
                    showConfirmation ? "Hide password" : "Show password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:text-[#2780c3]"
                >
                  {showConfirmation ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm leading-5 text-red-600" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2780c3] px-4 text-sm font-semibold text-white transition hover:bg-[#216fa8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <LoaderCircle size={17} className="animate-spin" />
              ) : (
                <LockKeyhole size={17} />
              )}
              {loading ? "Updating password..." : "Reset password"}
            </button>
          </form>
        )}

        {!complete && (
          <p className="mt-5 text-center text-xs leading-5 text-slate-400">
            This page returns home after 3 minutes without activity.
          </p>
        )}
      </motion.section>
    </div>
  );
}
