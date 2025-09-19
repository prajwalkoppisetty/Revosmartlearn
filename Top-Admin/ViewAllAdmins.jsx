import React, { useState, useEffect, useCallback } from "react";
import { MagnifyingGlassIcon, FunnelIcon, TrashIcon, PencilIcon, UserMinusIcon, UserPlusIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom"; // For navigation to edit page

const API_BASE_URL = "http://localhost:5000/api/admin"; // Base URL for admin routes

function ViewAllAdmins() {
  const [admins, setAdmins] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCollege, setFilterCollege] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterRole, setFilterRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchAdmins = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/approved`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setAdmins(data);
    } catch (err) {
      console.error("Error fetching admins:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  const filteredAdmins = admins.filter((admin) => {
    return (
      (admin.admin_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.college_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.admin_role.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterCollege === "" || admin.college_name === filterCollege) &&
      (filterStatus === "" || admin.status === filterStatus) &&
      (filterRole === "" || admin.admin_role === filterRole)
    );
  });

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      try {
        const response = await fetch(`${API_BASE_URL}/approved/${id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        alert("Admin deleted successfully!");
        fetchAdmins(); // Refresh the list
      } catch (err) {
        console.error("Error deleting admin:", err);
        alert(`Failed to delete admin: ${err.message}`);
      }
    }
  };

  const handleSuspendReactivate = async (id, currentStatus) => {
    const newStatus = currentStatus === "active" ? "suspended" : "active";
    if (window.confirm(`Are you sure you want to ${newStatus} this admin?`)) {
      try {
        const response = await fetch(`${API_BASE_URL}/approved/${id}/status`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        alert(`Admin status updated to ${newStatus}!`);
        fetchAdmins(); // Refresh the list
      } catch (err) {
        console.error("Error updating admin status:", err);
        alert(`Failed to update admin status: ${err.message}`);
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit_admin_details/${id}`); // Navigate to edit page
  };

  // Get unique colleges and roles for filter options
  const uniqueColleges = [...new Set(admins.map(admin => admin.college_name))];
  const uniqueRoles = [...new Set(admins.map(admin => admin.admin_role))];

  if (loading) {
    return <div className="container mx-auto p-6 text-center">Loading Admins...</div>;
  }

  if (error) {
    return <div className="container mx-auto p-6 text-center text-red-600">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-3xl font-bold text-cyan-700 mb-8 text-center">All Registered Admins</h2>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-wrap gap-4 items-center">
        <div className="relative flex-grow">
          <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, college, or role..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="relative">
          <FunnelIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            className="pl-10 pr-4 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={filterCollege}
            onChange={(e) => setFilterCollege(e.target.value)}
          >
            <option value="">All Colleges</option>
            {uniqueColleges.map(college => (
              <option key={college} value={college}>{college}</option>
            ))}
          </select>
        </div>

        <div className="relative">
          <FunnelIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            className="pl-10 pr-4 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        <div className="relative">
          <FunnelIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            className="pl-10 pr-4 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
          >
            <option value="">All Roles</option>
            {uniqueRoles.map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Admins Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow-md">
          <thead>
            <tr className="bg-cyan-600 text-white">
              <th className="py-3 px-4 text-left rounded-tl-lg">Name</th>
              <th className="py-3 px-4 text-left">College</th>
              <th className="py-3 px-4 text-left">Role</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left rounded-tr-lg">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredAdmins.length > 0 ? (
              filteredAdmins.map((admin) => (
                <tr key={admin._id} className="border-b last:border-b-0 hover:bg-gray-50">
                  <td className="py-3 px-4">{admin.admin_name}</td>
                  <td className="py-3 px-4">{admin.college_name}</td>
                  <td className="py-3 px-4">{admin.admin_role}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        admin.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {admin.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      onClick={() => handleEdit(admin._id)}
                      className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
                      title="Edit Admin"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleSuspendReactivate(admin._id, admin.status)}
                      className={`p-2 rounded-full ${
                        admin.status === "active"
                          ? "bg-yellow-100 text-yellow-600 hover:bg-yellow-200"
                          : "bg-green-100 text-green-600 hover:bg-green-200"
                      } transition`}
                      title={admin.status === "active" ? "Suspend Admin" : "Reactivate Admin"}
                    >
                      {admin.status === "active" ? (
                        <UserMinusIcon className="h-5 w-5" />
                      ) : (
                        <UserPlusIcon className="h-5 w-5" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(admin._id)}
                      className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition"
                      title="Delete Admin"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-4 text-center text-gray-500">
                  No admins found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewAllAdmins;