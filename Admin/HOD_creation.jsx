import React, { useState } from "react";
import { UserIcon, AcademicCapIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

const API_BASE_URL = "http://localhost:5000/api/hods"; // Assuming your backend runs on port 5000

const branches = ["Engineering", "Medical", "Management", "Law", "Arts", "Science", "New Branch"];
const genders = ["Male", "Female", "Other"];

function HOD_Creation() {
  const [formData, setFormData] = useState({
    name: "",
    branch: "",
    gender: "",
    phone: "",
    email: "",
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const generatePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
    let password = "";
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    setGeneratedPassword("");

    // Simple validation
    if (!formData.name || !formData.branch || !formData.gender || !formData.phone || !formData.email) {
      setErrorMessage("Please fill all fields.");
      return;
    }

    const password = generatePassword();

    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setGeneratedPassword(password);
        setSuccessMessage(`HOD ${formData.name} created successfully! Password: ${password}`);
        // Clear form
        setFormData({ name: "", branch: "", gender: "", phone: "", email: "" });
      } else {
        setErrorMessage(data.msg || "Failed to create HOD.");
      }
    } catch (error) {
      console.error("Error creating HOD:", error);
      setErrorMessage("Network error or server is unreachable.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-50 to-cyan-50 px-4">
      <form className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md space-y-6">
        <h2 className="text-3xl font-bold text-center text-cyan-700 mb-6">Create HOD</h2>

        {successMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            {successMessage}
          </div>
        )}
        {errorMessage && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {errorMessage}
          </div>
        )}

        {/* Name */}
        <div className="relative">
          <UserIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="HOD Name"
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
          />
        </div>

        {/* Branch */}
        <div className="relative">
          <AcademicCapIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <select
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm appearance-none"
          >
            <option value="" disabled>Select Branch</option>
            {branches.map((b, idx) => (
              <option key={idx} value={b}>{b}</option>
            ))}
          </select>
        </div>

        {/* Gender */}
        <div className="relative">
          <UserIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm appearance-none"
          >
            <option value="" disabled>Select Gender</option>
            {genders.map((g, idx) => (
              <option key={idx} value={g}>{g}</option>
            ))}
          </select>
        </div>

        {/* Phone */}
        <div className="relative">
          <PhoneIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <EnvelopeIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
          />
        </div>

        <button
          type="submit"
          onClick={handleSubmit}
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-xl font-semibold transition"
        >
          Create HOD
        </button>
      </form>
    </div>
  );
}

export default HOD_Creation;
