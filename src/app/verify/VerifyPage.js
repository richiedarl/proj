"use client";

import { useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";

export default function VerifyPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const choice = searchParams.get("choice") || "your action";
  const email = searchParams.get("email") || "example@gmail.com";

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const inputs = useRef([]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleVerify = () => {
    router.push("/admin"); // 🚀 go straight to admin page
  };

  // Handle OTP change with auto focus
  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 3) {
        inputs.current[index + 1].focus();
      }
    }
  };

  // Handle backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code === "1234") {
      setError("");
      alert(`✅ Success! You chose to ${choice}`);
      router.push("/"); // send back home for now
    } else {
      setError("OTP mismatch");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6 text-center">
        {/* Illustration placeholder (replace with actual image if needed) */}
        <div className="flex justify-center mb-4">
          <img src="./verify.png" alt="Verification" className="w-40" />
        </div>

        <h1 className="text-2xl font-bold text-teal-900 mb-2">Verification</h1>
        <p className="text-gray-600 text-sm">
          A 4-digit code has been sent to your mail <br />
          <span className="text-gray-800 font-medium">{email}</span>
        </p>

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <div className="flex justify-center gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                maxLength={1}
                ref={(el) => (inputs.current[index] = el)}
                className={`w-12 h-12 text-center text-lg font-semibold rounded-lg border ${
                  error
                    ? "border-red-500 text-red-500"
                    : "border-gray-300 focus:border-teal-600"
                } focus:outline-none`}
              />
            ))}
          </div>

          <button
            onClick={handleVerify}
            type="submit"
            className="w-full py-3 rounded-full text-white font-semibold transition-colors duration-200 bg-teal-900 hover:bg-teal-700"
          >
            Verify
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-4">
          Didn’t receive any code?{" "}
          <span className="text-teal-600 cursor-pointer">Resend</span>
        </p>
      </div>
    </div>
  );
}
