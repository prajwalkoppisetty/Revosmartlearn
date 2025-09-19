import React, { useState, useEffect, useCallback } from "react";
import { MagnifyingGlassIcon, FunnelIcon, TrashIcon, PencilIcon } from "@heroicons/react/24/outline";

const API_BASE_URL = "http://localhost:5000/api/hods"; // Assuming your backend runs on port 5000

function ManageHODs() {
  const [hods, setHODs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterBranch, setFilterBranch] = useState("");
  const [filterGender, setFilterGender] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHODs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setHODs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHODs();
  }, [fetchHODs]);

  const filteredHODs = hods.filter((hod) => {
    return (
      (hod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hod.branch.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hod.email.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filterBranch === "" || hod.branch === filterBranch) &&
      (filterGender === "" || hod.gender === filterGender)
    );
  });

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this HOD?")) {
      try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.msg || `HTTP error! status: ${response.status}`);
        }

        alert("HOD deleted successfully!");
        fetchHODs(); // Refresh the list
      } catch (err) {
        console.error("Error deleting HOD:", err);
        alert(`Failed to delete HOD: ${err.message}`);
      }
    }
  };

  const handleEdit = (id) => {
    alert(`Editing HOD with ID: ${id}`);
    // In a real application, this would navigate to an edit page or open a modal
  };

  // Get unique branches and genders for filter options
  const uniqueBranches = [...new Set(hods.map(hod => hod.branch))];
  const uniqueGenders = [...new Set(hods.map(hod => hod.gender))];

  if (loading) {
    return <div className="p-8 text-center">Loading HODs...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-600">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-3xl font-bold text-cyan-700 mb-8 text-center">Manage HODs</h2>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-wrap gap-4 items-center">
        <div className="relative flex-grow">
          <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, branch, or email..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="relative">
          <FunnelIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            className="pl-10 pr-4 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={filterBranch}
            onChange={(e) => setFilterBranch(e.target.value)}
          >
            <option value="">All Branches</option>
            {uniqueBranches.map(branch => (
              <option key={branch} value={branch}>{branch}</option>
            ))}
          </select>
        </div>

        <div className="relative">
          <FunnelIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            className="pl-10 pr-4 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            value={filterGender}
            onChange={(e) => setFilterGender(e.target.value)}
          >
            <option value="">All Genders</option>
            {uniqueGenders.map(gender => (
              <option key={gender} value={gender}>{gender}</option>
            ))}
          </select>
        </div>
      </div>

      {/* HODs Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow-md">
          <thead>
            <tr className="bg-cyan-600 text-white">
              <th className="py-3 px-4 text-left rounded-tl-lg">Name</th>
              <th className="py-3 px-4 text-left">Branch</th>
              <th className="py-3 px-4 text-left">Gender</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Phone</th>
              <th className="py-3 px-4 text-left rounded-tr-lg">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredHODs.length > 0 ? (
              filteredHODs.map((hod) => (
                <tr key={hod._id} className="border-b last:border-b-0 hover:bg-gray-50">
                  <td className="py-3 px-4">{hod.name}</td>
                  <td className="py-3 px-4">{hod.branch}</td>
                  <td className="py-3 px-4">{hod.gender}</td>
                  <td className="py-3 px-4">{hod.email}</td>
                  <td className="py-3 px-4">{hod.phone}</td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      onClick={() => handleEdit(hod._id)}
                      className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition"
                      title="Edit HOD"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(hod._id)}
                      className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition"
                      title="Delete HOD"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-4 text-center text-gray-500">
                  No HODs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageHODs;