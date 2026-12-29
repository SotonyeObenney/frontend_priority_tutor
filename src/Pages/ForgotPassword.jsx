import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api";
import { ScatterCoursePills } from "../components/CourseCodePill";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [resendMessage, setResendMessage] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const validateEmail = (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return "Please enter your email address.";
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await apiFetch("auth/forgot-password", {
        method: "POST",
        body: { email: email.trim() },
      });
      setIsSubmitted(true);
      setCooldown(30);
    } catch (err) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0) return;
    setResendMessage("");
    try {
      await apiFetch("auth/forgot-password", {
        method: "POST",
        body: { email: email.trim() },
      });
      setCooldown(30);
      setResendMessage("A new reset link has been sent to your email.");
    } catch (err) {
      setResendMessage(
        err?.message || "Could not resend the email. Please try again.",
      );
    }
  };

  return (
    <main className="relative min-h-[calc(100vh-4rem)] w-full bg-cream flex items-center justify-center px-4 py-12 overflow-hidden">
      <ScatterCoursePills />

      <div className="relative z-10 w-full max-w-md bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
        {!isSubmitted ? (
          <>
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-navy">
                Forgot password?
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Enter the email address linked to your account and we&apos;ll
                send you a link to reset your password.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="forgot-password-email"
                  className="block text-sm font-medium text-navy mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="forgot-password-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="example@email.com"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "email-error" : undefined}
                  className={`w-full h-10 px-3 rounded-lg border bg-white text-sm text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors ${
                    error
                      ? "border-danger focus:ring-danger/30"
                      : "border-gray-300 focus:border-navy focus:ring-navy/20"
                  }`}
                />
                {error && (
                  <p
                    id="email-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-danger"
                  >
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-10 rounded-lg bg-navy text-cream text-sm font-medium hover:bg-navy/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? "Sending reset link..." : "Send reset link"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Remember your password?{" "}
              <Link
                to="/auth/login"
                className="font-medium text-gold hover:opacity-80 transition-opacity"
              >
                Back to Sign in
              </Link>
            </p>
          </>
        ) : (
          <div className="text-center">
            <div className="mx-auto mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-success/15 text-success">
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-navy">
              Check your email
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              If an account exists for{" "}
              <span className="font-medium text-navy">{email.trim()}</span>,
              we&apos;ve sent a password reset link.
            </p>

            <div className="mt-6 space-y-3">
              <Link
                to="/auth/login"
                className="flex items-center justify-center w-full h-10 rounded-lg bg-navy text-cream text-sm font-medium hover:bg-navy/90 transition-colors"
              >
                Back to Sign in
              </Link>

              <p className="text-sm text-gray-500">
                Didn&apos;t receive the email?{" "}
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={cooldown > 0}
                  className="font-medium text-gold disabled:text-gray-400 disabled:cursor-not-allowed hover:opacity-80 transition-opacity"
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend email"}
                </button>
              </p>

              {resendMessage && (
                <p className="text-xs font-medium text-success">
                  {resendMessage}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default ForgotPassword;
