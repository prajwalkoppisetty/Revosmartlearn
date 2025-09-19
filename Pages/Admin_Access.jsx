import React, { useState, useEffect } from "react";
import {
  UserIcon,
  BuildingLibraryIcon,
  IdentificationIcon,
  PhotoIcon,
  DocumentIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = "http://localhost:5000/api/admins";

function AdminRequestAccess() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    college_name: "",
    admin_name: "",
    admin_role: "",
    institution_type: "",
    logo: "",
    proofs: [],
    email: "",
    phone: "",
  });

  const institutionTypes = [
    "University",
    "College",
    "High School",
    "Vocational School",
    "Other",
  ];

  const [logoPreview, setLogoPreview] = useState(null);
  const [proofPreviews, setProofPreviews] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [countdown, setCountdown] = useState(5);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "logo") {
      const fileURL = URL.createObjectURL(files[0]);
      setFormData({ ...formData, logo: fileURL });
      setLogoPreview(fileURL);
    } else if (name === "proofs") {
      if (files.length < 2 || files.length > 4) {
        setErrorMessage("Please upload between 2 and 4 verification documents.");
        return;
      }
      const filesURLs = Array.from(files).map((file) => URL.createObjectURL(file));
      setFormData({ ...formData, proofs: filesURLs });
      setProofPreviews(filesURLs);
      setErrorMessage("");
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.college_name || !formData.admin_name || !formData.admin_role || !formData.institution_type) {
      setErrorMessage("Please fill all required fields.");
      return;
    }

    if (formData.proofs.length < 2) {
      setErrorMessage("Please upload at least 2 verification documents.");
      return;
    }

    setErrorMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.msg || "Failed to submit request.");
      }

      const data = await response.json();
      setSuccessMessage(
        "✅ Your request has been submitted successfully! Our team will verify your details."
      );
      setFormData({
        college_name: "",
        admin_name: "",
        admin_role: "",
        institution_type: "",
        logo: "",
        proofs: [],
        email: "",
        phone: "",
      });
      setLogoPreview(null);
      setProofPreviews([]);
      setCountdown(5);
    } catch (err) {
      console.error(err);
      setErrorMessage(err.message);
    }
  };

  // Countdown effect
  useEffect(() => {
    if (!successMessage) return;
    if (countdown === 0) {
      navigate("/"); // redirect to homepage
      return;
    }
    const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, successMessage, navigate]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-50 to-cyan-50 px-4">
      <form className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md space-y-6" onSubmit={handleSubmit}>
        <h2 className="text-3xl font-bold text-center text-cyan-700 mb-6">Admin Request Access</h2>

        {successMessage && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded flex flex-col gap-2">
            <span>{successMessage}</span>
            <span className="text-sm text-green-800">
              Redirecting to homepage in {countdown} second{countdown > 1 ? "s" : ""}
            </span>
          </div>
        )}

        {errorMessage && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {errorMessage}
          </div>
        )}

        {/* College Name */}
        <div className="relative">
          <BuildingLibraryIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <input
            type="text"
            name="college_name"
            value={formData.college_name}
            onChange={handleChange}
            placeholder="College Name"
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
            required
          />
        </div>

        {/* Admin Name */}
        <div className="relative">
          <UserIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <input
            type="text"
            name="admin_name"
            value={formData.admin_name}
            onChange={handleChange}
            placeholder="Admin Name"
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
            required
          />
        </div>

        {/* Email */}
        <div className="relative">
          <UserIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Admin Email"
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
            required
          />
        </div>

        {/* Phone */}
        <div className="relative">
          <UserIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Admin Phone"
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
            required
          />
        </div>

        {/* Admin Role */}
        <div className="relative">
          <IdentificationIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <select
            name="admin_role"
            value={formData.admin_role}
            onChange={handleChange}
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm appearance-none"
            required
          >
            <option value="" disabled>Select Admin Role</option>
            <option value="Principal">Principal</option>
            <option value="HOD">HOD</option>
          </select>
        </div>

        {/* Institution Type */}
        <div className="relative">
          <BuildingLibraryIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <select
            name="institution_type"
            value={formData.institution_type || ""}
            onChange={handleChange}
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm appearance-none"
            required
          >
            <option value="" disabled>Select Institution Type</option>
            {institutionTypes.map((type, idx) => (
              <option key={idx} value={type}>{type}</option>
            ))}
          </select>
        </div>

        {/* Logo Upload */}
        <div>
          <label className="flex items-center gap-3 cursor-pointer border border-dashed border-cyan-300 rounded-xl px-4 py-3 hover:bg-cyan-50 transition">
            <PhotoIcon className="h-6 w-6 text-cyan-500" />
            <span>{logoPreview ? "Change Logo" : "Upload College Logo"}</span>
            <input type="file" name="logo" accept="image/*" onChange={handleChange} className="hidden" />
          </label>
          {logoPreview && (
            <img src={logoPreview} alt="Logo Preview" className="mt-2 h-20 w-20 object-cover rounded-lg shadow-md" />
          )}
        </div>

        {/* Verification Proofs */}
        <div>
          <label className="flex flex-col gap-2 border border-dashed border-cyan-300 rounded-xl px-4 py-3 hover:bg-cyan-50 transition cursor-pointer">
            <div className="flex items-center gap-3">
              <DocumentIcon className="h-6 w-6 text-cyan-500" />
              <span>Upload 2–4 Verification Documents</span>
            </div>
            <small className="text-slate-500">
              Acceptable: College ID, Registration Certificate, Personal ID (Passport, Driving License, Aadhar), Authorization Letter
            </small>
            <input
              type="file"
              name="proofs"
              accept=".jpg,.jpeg,.png,.pdf"
              multiple
              onChange={handleChange}
              className="hidden"
            />
          </label>
          <div className="flex flex-wrap mt-2 gap-2">
            {proofPreviews.map((file, index) => (
              <div key={index} className="border rounded-lg p-2 bg-white shadow-sm">
                <img src={file} alt={`Proof ${index + 1}`} className="h-16 w-16 object-cover rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-xl font-semibold transition flex justify-center items-center gap-2"
        >
          <UserIcon className="h-5 w-5" /> Request Access
        </button>
      </form>
    </div>
  );
}

export default AdminRequestAccess;
