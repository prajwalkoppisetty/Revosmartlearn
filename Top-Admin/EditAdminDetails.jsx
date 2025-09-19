import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PencilIcon, BuildingLibraryIcon, IdentificationIcon, UserIcon, EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/outline";

const API_BASE_URL = "http://localhost:5000/api/admin/approved"; // Base URL for approved admin routes

function EditAdminDetails() {
  const { id } = useParams(); // Get admin ID from URL
  const navigate = useNavigate();
  const [adminDetails, setAdminDetails] = useState({
    admin_name: "",
    college_name: "",
    admin_role: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const fetchAdminDetails = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setAdminDetails({
        admin_name: data.admin_name,
        college_name: data.college_name,
        admin_role: data.admin_role,
        email: data.email,
        phone: data.phone,
      });
    } catch (err) {
      console.error("Error fetching admin details:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchAdminDetails();
  }, [fetchAdminDetails]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdminDetails({ ...adminDetails, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(adminDetails),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      setSuccessMessage("Admin details updated successfully!");
      setTimeout(() => navigate("/view_all_admins"), 2000); // Redirect after 2 seconds
    } catch (err) {
      console.error("Error updating admin details:", err);
      setError(`Failed to update admin: ${err.message}`);
    }
  };

  if (loading) {
    return <div className="container mx-auto p-6 text-center">Loading Admin Details...</div>;
  }

  if (error) {
    return <div className="container mx-auto p-6 text-center text-red-600">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-6 bg-white shadow-lg rounded-xl max-w-md">
      <h2 className="text-3xl font-bold text-cyan-700 mb-8 text-center">Edit Admin Details</h2>
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          {successMessage}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Admin Name */}
        <div className="relative">
          <UserIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            name="admin_name"
            value={adminDetails.admin_name}
            onChange={handleChange}
            placeholder="Admin Name"
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
        </div>

        {/* College Association */}
        <div className="relative">
          <BuildingLibraryIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            name="college_name"
            value={adminDetails.college_name}
            onChange={handleChange}
            placeholder="College Name"
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
        </div>

        {/* Admin Role */}
        <div className="relative">
          <IdentificationIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            name="admin_role"
            value={adminDetails.admin_role}
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          >
            <option value="">Select Role</option>
            <option value="Principal">Principal</option>
            <option value="HOD">HOD</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>

        {/* Contact Info (Email) */}
        <div className="relative">
          <EnvelopeIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            name="email"
            value={adminDetails.email}
            onChange={handleChange}
            placeholder="Contact Email"
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
        </div>

        {/* Contact Info (Phone) - Added */}
        <div className="relative">
          <PhoneIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            name="phone"
            value={adminDetails.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg transition flex items-center justify-center gap-2"
        >
          <PencilIcon className="h-5 w-5" /> Update Details
        </button>
      </form>
    </div>
  );
}

export default EditAdminDetails;