"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  // --- form field states ---
  const [fullName, setFullName]               = useState("");
  const [email, setEmail]                     = useState("");
  const [password, setPassword]               = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // --- touched states (so errors only show after user visits a field) ---
  const [nameTouched,    setNameTouched]    = useState(false);
  const [emailTouched,   setEmailTouched]   = useState(false);
  const [passTouched,    setPassTouched]    = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  // --- validation functions ---
  function isValidEmail(val: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function getPasswordStrength(val: string) {
    if (val.length === 0) return null;
    if (val.length < 6)   return "weak";
    const hasUpper   = /[A-Z]/.test(val);
    const hasNumber  = /[0-9]/.test(val);
    const hasSpecial = /[!@#$%^&*]/.test(val);
    const score = [hasUpper, hasNumber, hasSpecial].filter(Boolean).length;
    if (score === 3 && val.length >= 10) return "strong";
    if (score >= 1) return "medium";
    return "weak";
  }

  // --- derived validation values ---
  const nameValid      = fullName.trim().length >= 2;
  const emailValid     = isValidEmail(email);
  const passwordStrength = getPasswordStrength(password);
  const passwordValid  = password.length >= 8;
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;
  const passwordsMismatch = confirmPassword.length > 0 && password !== confirmPassword;

  // All fields must pass before Submit enables
  const canSubmit = nameValid && emailValid && passwordValid && passwordsMatch;

  // --- strength bar colour ---
  function strengthColour() {
    if (passwordStrength === "strong") return "bg-green-500";
    if (passwordStrength === "medium") return "bg-yellow-400";
    return "bg-red-500";
  }
  function strengthWidth() {
    if (passwordStrength === "strong") return "w-full";
    if (passwordStrength === "medium") return "w-2/3";
    if (passwordStrength === "weak")   return "w-1/3";
    return "w-0";
  }

  // --- submit handler ---
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setIsLoading(true);
    setServerError("");

    try {
      // Replace this URL with your real API endpoint later
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }),
      });

      if (res.ok) {
        // Success — go to login page
        router.push("/?registered=true");
      } else {
        const data = await res.json();
        setServerError(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setServerError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">

      {/* Logo and title — same style as your login page */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Strike Engine</h1>
        <p className="text-sm text-gray-500 mt-1">CyBreach — Attack Simulation Platform</p>
      </div>

      {/* Sign Up Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 w-full max-w-md p-8">

        <h2 className="text-lg font-semibold text-gray-900 mb-6">Create your account</h2>

        {/* Server error message */}
        {serverError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Full Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              onBlur={() => setNameTouched(true)}
              placeholder="Rahul Kapoor"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {nameTouched && !nameValid && (
              <p className="text-xs text-red-500 mt-1">
                ✗ Name must be at least 2 characters
              </p>
            )}
            {nameValid && (
              <p className="text-xs text-green-600 mt-1">✓ Looks good</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400 text-sm">✉</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setEmailTouched(true)}
                placeholder="you@cybreach.io"
                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {emailTouched && !emailValid && email.length > 0 && (
              <p className="text-xs text-red-500 mt-1">
                ✗ Enter a valid email address
              </p>
            )}
            {emailValid && (
              <p className="text-xs text-green-600 mt-1">✓ Valid email</p>
            )}
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400 text-sm">🔒</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setPassTouched(true)}
                placeholder="Min 8 characters"
                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Strength bar — shows as soon as user starts typing */}
            {password.length > 0 && (
              <div className="mt-2">
                <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-300 
                                  ${strengthWidth()} ${strengthColour()}`} />
                </div>
                <p className={`text-xs mt-1 ${
                  passwordStrength === "strong" ? "text-green-600" :
                  passwordStrength === "medium" ? "text-yellow-600" : "text-red-500"
                }`}>
                  {passwordStrength === "strong" && "✓ Strong password"}
                  {passwordStrength === "medium" && "⚠ Add uppercase letters, numbers or symbols"}
                  {passwordStrength === "weak"   && "✗ Too weak — minimum 8 characters"}
                </p>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm password
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400 text-sm">🔒</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setConfirmTouched(true)}
                placeholder="Re-enter your password"
                className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {passwordsMatch && (
              <p className="text-xs text-green-600 mt-1">✓ Passwords match</p>
            )}
            {passwordsMismatch && (
              <p className="text-xs text-red-500 mt-1">✗ Passwords do not match</p>
            )}
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={!canSubmit || isLoading}
            className={`w-full py-2.5 rounded-lg text-white text-sm font-medium
                        transition-all duration-200
                        ${canSubmit && !isLoading
                          ? "bg-blue-600 hover:bg-blue-700 cursor-pointer"
                          : "bg-blue-300 cursor-not-allowed opacity-60"
                        }`}
          >
            {isLoading ? "Creating account..." : "Create account"}
          </button>

        </form>

        {/* Link back to login */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <a href="/" className="text-blue-600 font-medium hover:underline">
            Sign in
          </a>
        </p>

      </div>
    </div>
  );
}