import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiFetch } from "../api";
import { ScatterCoursePills } from "../components/CourseCodePill";

function EyeIcon({ open }) {
  return open ? (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
      />
    </svg>
  ) : (
    <svg
      className="w-4 h-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

export function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReset, setIsReset] = useState(false);

  const validate = () => {
    if (!token) {
      return "Reset token is missing or invalid. Please request a new reset link.";
    }
    if (!password) {
      return "Please enter a new password.";
    }
    if (password.length < 8) {
      return "Password must be at least 8 characters long.";
    }
    if (password !== confirmPassword) {
      return "Passwords do not match.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await apiFetch("auth/reset-password", {
        method: "POST",
        body: {
          token,
          password,
          confirm_password: confirmPassword,
        },
      });
      setIsReset(true);
    } catch (err) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = `w-full h-10 pl-3 pr-10 rounded-lg border bg-white text-sm text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-colors ${
    error
      ? "border-danger focus:ring-danger/30"
      : "border-gray-300 focus:border-navy focus:ring-navy/20"
  }`;

  return (
    <main className="relative min-h-[calc(100vh-4rem)] w-full bg-cream flex items-center justify-center px-4 py-12 overflow-hidden">
      <ScatterCoursePills />

      <div className="relative z-10 w-full max-w-md bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
        {!isReset ? (
          <>
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-navy">
                Reset password
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Choose a new password for your Priority Tutor account.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="reset-password-new"
                  className="block text-sm font-medium text-navy mb-1.5"
                >
                  New password
                </label>
                <div className="relative">
                  <input
                    id="reset-password-new"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                      error ? "reset-password-error" : undefined
                    }
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="At least 8 characters"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/20 rounded-r-lg transition-colors"
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reset-password-confirm"
                  className="block text-sm font-medium text-navy mb-1.5"
                >
                  Confirm new password
                </label>
                <div className="relative">
                  <input
                    id="reset-password-confirm"
                    name="confirm_password"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                      error ? "reset-password-error" : undefined
                    }
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Re-enter your new password"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    aria-pressed={showConfirmPassword}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/20 rounded-r-lg transition-colors"
                  >
                    <EyeIcon open={showConfirmPassword} />
                  </button>
                </div>
              </div>

              {error && (
                <p
                  id="reset-password-error"
                  role="alert"
                  className="text-xs font-medium text-danger"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-10 rounded-lg bg-navy text-cream text-sm font-medium hover:bg-navy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? "Resetting password..." : "Reset password"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              Need a new link?{" "}
              <Link
                to="/forgot-password"
                className="font-medium text-gold hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 rounded transition-opacity"
              >
                Request another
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
              Password updated
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Your password has been reset successfully. You can now sign in
              with your new password.
            </p>

            <div className="mt-6">
              <Link
                to="auth/login"
                className="flex items-center justify-center w-full h-10 rounded-lg bg-navy text-cream text-sm font-medium hover:bg-navy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/30 transition-colors"
              >
                Back to Sign in
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default ResetPassword;
