import React, { useState } from "react";
import { Mail, Lock } from "lucide-react";
import AuthLayout from "./AuthLayout";

const BASE_URL = "http://localhost:8000/auth";

export default function LoginPage({ onSwitchToSignup ,onLoginSuccess}) {
  const [identifier, setIdentifier] = useState(""); // Can be username or email
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent form default submission

    // Basic validation
    if (!identifier || !password) {
      setMessage("Please enter both username/email and password");
      setIsError(true);
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Identifier: identifier, // Changed from Username to Identifier
          Password: password,
        }),
      });

      const data = await response.json();

      if (response.ok && data.access_token) {
        setMessage("Successfully Logged In!");
        setIsError(false);

        // Store token and user info in localStorage
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("userId", data.UserId);
        localStorage.setItem("username", data.Username);
        localStorage.setItem("email", data.mailId);
        localStorage.setItem("UserType",data.UserType)

        // Redirect to dashboard or home page after 1 second
        setTimeout(() => {
          onLoginSuccess();
          // Add your navigation logic here
          // e.g., window.location.href = "/dashboard";
          // or use React Router: navigate("/dashboard");
        }, 100);

      } else {
        // Handle error response
        setMessage(data.detail || "Invalid credentials");
        setIsError(true);
      }
    } catch (err) {
      console.error("Login error:", err);
      setMessage("Server error. Please try again later.");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Login" subtitle="Welcome Back">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Message Display */}
        {message && (
          <div
            className={`p-3 rounded-lg text-center text-sm ${
              isError
                ? "bg-red-50 text-red-600 border border-red-200"
                : "bg-green-50 text-green-600 border border-green-200"
            }`}
          >
            {message}
          </div>
        )}

        {/* Email / Username Input */}
        <div className="relative">
          <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="w-full pl-10 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            placeholder="Enter Email or Username"
            required
            disabled={loading}
          />
        </div>

        {/* Password Input */}
        <div className="relative">
          <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            placeholder="Enter Password"
            required
            disabled={loading}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-teal-700 text-white py-2 rounded-lg font-semibold hover:bg-teal-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Switch to Signup */}
        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToSignup}
            className="text-teal-600 font-bold hover:text-teal-700 transition-colors"
          >
            Sign up
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}