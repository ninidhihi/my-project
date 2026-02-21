import React, { useState } from "react";
import { Mail, Lock, HelpCircle } from "lucide-react";
import AuthLayout from "./AuthLayout";

const BASE_URL = "http://localhost:8000/auth";

export default function SignupPage({ onSwitchToLogin }) {

  const [formData, setFormData] = useState({
    mailId: "",
    username: "",
    firstName: "",
    lastName: "",
    UserType:"",
    dateOfBirth: "",
    password: "",
    securityQuestion: "",
    securityAnswer: ""
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const securityQuestions = [
    "What is your mother's maiden name?",
    "What was the name of your first pet?",
    "What city were you born in?"
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {

    setErrorMessage("");
    setSuccessMessage("");

    // ---- Validation ----
    if (
      !formData.mailId ||
      !formData.username ||
      !formData.password ||
      !formData.UserType ||
      !formData.securityQuestion ||
      !formData.securityAnswer
    ) {
      setErrorMessage("Please fill all mandatory fields");
      return;
    }

    if (formData.password.length > 72) {
      setErrorMessage("Password too long (max 72 characters allowed)");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        mailId: formData.mailId,
        Username: formData.username,
        FirstName: formData.firstName,
        LastName: formData.lastName,
        UserType:formData.UserType,
        DateOfBirth: formData.dateOfBirth
          ? new Date(formData.dateOfBirth).toISOString()
          : null,
        Password: formData.password,
        SecurityQuestion: formData.securityQuestion,
        SecurityAnswer: formData.securityAnswer
      };

      const response = await fetch(`${BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      localStorage.setItem("UserType", formData.UserType);
      localStorage.setItem("token", data.token);

      if (!response.ok) {
        throw new Error(
          data.detail?.[0]?.msg ||
          data.detail ||
          "Signup failed"
        );
      }

      // ✅ SUCCESS
      setSuccessMessage("Account created successfully! Redirecting to login...");
      setFormData({
        mailId: "",
        username: "",
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        password: "",
        securityQuestion: "",
        securityAnswer: ""
      });

      // 🔄 AUTO-REDIRECT after 2 seconds
      setTimeout(() => {
        onSwitchToLogin();
      }, 2000);

    } catch (error) {
      setErrorMessage(error.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      // subtitle="Professional Registration"
    >
      <div className="space-y-5">

        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={formData.mailId}
            onChange={(e) => handleChange("mailId", e.target.value)}
            className="w-full pl-10 px-4 py-2 border rounded-lg outline-none"
            placeholder="Email *"
          />
        </div>

        {/* Username */}
        <input
          type="text"
          value={formData.username}
          onChange={(e) => handleChange("username", e.target.value)}
          className="w-full px-4 py-2 border rounded-lg outline-none"
          placeholder="Username *"
        />

        {/* Name */}
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="First Name"
            value={formData.firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            className="w-full px-4 py-2 border rounded-lg outline-none"
          />
          <input
            type="text"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            className="w-full px-4 py-2 border rounded-lg outline-none"
          />
        </div>

        {/* User Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            User Category *
          </label>

          <div className="grid grid-cols-2 gap-4">
            <div
              onClick={() =>
                setFormData({ ...formData, UserType: "student" })
              }
              className={`cursor-pointer p-4 border rounded-xl text-center
                ${
                  formData.UserType === "student"
                    ? "border-teal-600 bg-teal-50"
                    : "border-gray-300"
                }`}
            >
              🎓
              <p className="mt-2 font-medium">Student</p>
            </div>

            <div
              onClick={() =>
                setFormData({ ...formData, UserType: "working" })
              }
              className={`cursor-pointer p-4 border rounded-xl text-center
                ${
                  formData.UserType === "working"
                    ? "border-teal-600 bg-teal-50"
                    : "border-gray-300"
                }`}
            >
              💼
              <p className="mt-2 font-medium">Working Professional</p>
            </div>
          </div>
        </div>

        {/* DOB */}
        <input
          type="date"
          value={formData.dateOfBirth}
          onChange={(e) => handleChange("dateOfBirth", e.target.value)}
          className="w-full px-4 py-2 border rounded-lg outline-none"
        />

        {/* Password */}
        <div className="relative">
          <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="password"
            value={formData.password}
            onChange={(e) => handleChange("password", e.target.value)}
            className="w-full pl-10 px-4 py-2 border rounded-lg outline-none"
            placeholder="Password *"
          />
        </div>

        {/* Security Question */}
        <div className="relative">
          <HelpCircle className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <select
            value={formData.securityQuestion}
            onChange={(e) => handleChange("securityQuestion", e.target.value)}
            className="w-full pl-10 px-4 py-2 border rounded-lg bg-white outline-none"
          >
            <option value="">Select Security Question *</option>
            {securityQuestions.map((q, i) => (
              <option key={i} value={q}>{q}</option>
            ))}
          </select>
        </div>

        {/* Security Answer */}
        <input
          type="text"
          value={formData.securityAnswer}
          onChange={(e) => handleChange("securityAnswer", e.target.value)}
          className="w-full px-4 py-2 border rounded-lg outline-none"
          placeholder="Security Answer *"
        />

        {/* Messages */}
        {errorMessage && (
          <p className="text-red-600 text-sm text-center">
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p className="text-green-600 font-semibold text-sm text-center">
            {successMessage}
          </p>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-teal-700 text-white py-2 rounded-lg font-semibold disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <button
            onClick={onSwitchToLogin}
            className="text-teal-600 font-bold"
          >
            Login
          </button>
        </p> 

      </div>
    </AuthLayout>
  );
}
