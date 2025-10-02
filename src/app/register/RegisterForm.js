"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FaCalendarAlt, FaEye, FaEyeSlash } from "react-icons/fa";
import React from 'react'

export default function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
 const [choice, setChoice] = useState("Buy");

  // Run only on client after mount
  React.useEffect(() => {
    const param = searchParams.get("choice");
    if (param) setChoice(param);
  }, [searchParams]);


  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    dob: "",
    referral: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.fullname || !formData.email || !formData.phone || !formData.dob || !formData.password) {
      setError("Please fill in all required fields");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    // Redirect to verification with user choice + email
    router.push(`/verify?choice=${choice}&email=${encodeURIComponent(formData.email)}`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold text-center text-teal-900">Get Started</h1>
        <p className="text-center text-gray-500 text-sm mb-6">
          Get full value for every Purchase!
        </p>

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Fullname */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fullname</label>
            <input
              type="text"
              name="fullname"
              placeholder="John Doe"
              value={formData.fullname}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-teal-600 text-sm"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-teal-600 text-sm"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone No</label>
            <input
              type="tel"
              name="phone"
              placeholder="+234..."
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-teal-600 text-sm"
            />
          </div>

          {/* Date of Birth */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-teal-600 text-sm pr-10"
          />
          <FaCalendarAlt className="absolute right-3 top-10 text-gray-400 pointer-events-none" />
        </div>


          {/* Referral */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Referral Code (Optional)
            </label>
            <input
              type="text"
              name="referral"
              placeholder="BUYONE234"
              value={formData.referral}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-teal-600 text-sm"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-teal-600 text-sm"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-10 text-gray-400"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-teal-600 text-sm"
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-10 text-gray-400"
            >
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>


          {/* Terms */}
          <div className="flex items-start space-x-2">
            <input type="checkbox" required className="mt-1" />
            <p className="text-xs text-gray-500">
              By submitting, you have agreed to our{" "}
              <span className="text-teal-600">Privacy policy</span> and{" "}
              <span className="text-teal-600">Terms of use</span>.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-gray-500 text-white font-semibold hover:bg-teal-900 transition-colors"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <span className="text-teal-600 cursor-pointer">Sign In</span>
        </p>
      </div>
    </div>
  );
}
