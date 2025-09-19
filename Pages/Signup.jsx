import React, { useState } from "react";
import { UserIcon, LockClosedIcon, BuildingLibraryIcon, IdentificationIcon, PhotoIcon } from "@heroicons/react/24/outline";

function Signup() {
  const [formData, setFormData] = useState({
    college_name: "",
    admin_name: "",
    admin_role: "",
    logo: null,
    password: "",
  });

  const [logoPreview, setLogoPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "logo") {
      setFormData({ ...formData, logo: files[0] });
      setLogoPreview(URL.createObjectURL(files[0]));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Signup form submitted. Check the console for data.");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-50 to-cyan-50">
      <form onSubmit={handleSubmit} className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md space-y-6">
        <h2 className="text-3xl font-bold text-center text-cyan-700 mb-6">Admin Signup</h2>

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

        {/* Admin Role */}
        <div className="relative">
          <IdentificationIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <input
            type="text"
            name="admin_role"
            value={formData.admin_role}
            onChange={handleChange}
            placeholder="Admin Role in College"
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
            required
          />
        </div>

        {/* Logo Upload */}
        <div>
          <label className="flex items-center gap-3 cursor-pointer border border-dashed border-cyan-300 rounded-xl px-4 py-3 hover:bg-cyan-50 transition">
            <PhotoIcon className="h-6 w-6 text-cyan-500" />
            <span>{logoPreview ? "Change Logo" : "Upload College Logo"}</span>
            <input type="file" name="logo" accept="image/*" onChange={handleChange} className="hidden" required />
          </label>
          {logoPreview && (
            <img src={logoPreview} alt="Logo Preview" className="mt-2 h-20 w-20 object-cover rounded-lg shadow-md" />
          )}
        </div>

        {/* Password */}
        <div className="relative">
          <LockClosedIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-500" />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full border rounded-xl px-3 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm"
            required
          />
        </div>

        {/* Submit */}
        <button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-xl font-semibold transition flex justify-center items-center gap-2">
          <UserIcon className="h-5 w-5" /> Signup
        </button>
      </form>
    </div>
  );
}

export default Signup;
