import React, { useState, useEffect, useCallback } from "react";
import { XMarkIcon, CheckIcon, XCircleIcon } from "@heroicons/react/24/outline";
const API_BASE_URL = "http://localhost:5000/api/admins";


function Accept_Admins() {
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [adminRequests, setAdminRequests] = useState([]);
  const [enlargedProof, setEnlargedProof] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  // 🔑 Helper: attach JWT
  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError(null);
    setSuccessMessage("");
    try {
      const response = await fetch(`${API_BASE_URL}/requests?status=pending`, {
        headers: authHeaders,
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setAdminRequests(data);
    } catch (err) {
      console.error("Error fetching admin requests:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleAccept = async (adminId) => {
  if (window.confirm("Approve this admin request?")) {
    try {
      const response = await fetch(`${API_BASE_URL}/requests/${adminId}/approve`, {
        method: "POST", // change from PUT
        headers: authHeaders,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.msg || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setSuccessMessage(`Admin approved! Temp Password: ${data.temp_password}, Code: ${data.special_code}`);
      setSelectedAdmin(null);
      fetchRequests();
    } catch (err) {
      console.error("Error approving admin:", err);
      setError(`Failed to approve admin: ${err.message}`);
    }
  }
};


  const handleReject = async (adminId) => {
  if (window.confirm("Reject this admin request?")) {
    try {
      const response = await fetch(`${API_BASE_URL}/requests/${adminId}/reject`, {
        method: "POST", // change from PUT
        headers: authHeaders,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.msg || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setSuccessMessage(`Admin request rejected.`);
      setSelectedAdmin(null);
      fetchRequests();
    } catch (err) {
      console.error("Error rejecting admin:", err);
      setError(`Failed to reject admin: ${err.message}`);
    }
  }
};


  if (loading) return <div className="p-8 text-center">Loading Admin Requests...</div>;
  if (error) return <div className="p-8 text-center text-red-600">Error: {error}</div>;

  return (
    <div className="p-8 bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Pending Admin Requests
      </h1>

      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          {successMessage}
        </div>
      )}

      {adminRequests.length === 0 ? (
        <p className="text-center text-gray-600">No pending admin requests.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminRequests.map((admin) => (
            <div
              key={admin.id}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center cursor-pointer hover:scale-105 transition"
              onClick={() => setSelectedAdmin(admin)}
            >
              <img
                src={admin.college_logo || "https://via.placeholder.com/80x80.png?text=No+Logo"}
                alt={admin.college_name}
                className="h-20 w-20 object-cover rounded-full mb-3 border-2 border-indigo-400"
              />
              <h3 className="text-lg font-semibold">{admin.admin_name}</h3>
              <p className="text-sm text-gray-500">{admin.admin_role}</p>
              <p className="text-sm text-gray-400">{admin.college_name}</p>
            </div>
          ))}
        </div>
      )}

      {/* Details overlay */}
      {selectedAdmin && (
        <div className="fixed inset-0 flex justify-center items-center z-50">
          <div
            className="absolute inset-0 backdrop-blur-sm bg-white/30"
            onClick={() => setSelectedAdmin(null)}
          ></div>

          <div className="relative bg-white rounded-3xl shadow-2xl p-6 max-w-lg w-full border border-gray-200 z-10">
            <XMarkIcon
              className="h-6 w-6 text-gray-500 absolute top-4 right-4 cursor-pointer"
              onClick={() => setSelectedAdmin(null)}
            />
            <div className="flex flex-col items-center">
              <img
                src={selectedAdmin.college_logo || "https://via.placeholder.com/80x80.png?text=No+Logo"}
                alt={selectedAdmin.college_name}
                className="h-24 w-24 object-cover rounded-full mb-4 border-2 border-indigo-300"
              />
              <h2 className="text-2xl font-bold mb-1 text-gray-800">
                {selectedAdmin.admin_name}
              </h2>
              <p className="text-gray-600">
                {selectedAdmin.admin_role} at {selectedAdmin.college_name}
              </p>
              <p className="text-gray-600">Email: {selectedAdmin.email}</p>
              <p className="text-gray-600">Phone: {selectedAdmin.phone}</p>
            </div>

            <h3 className="text-lg font-semibold mt-6 mb-2 text-gray-700">
              Verification Documents
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedAdmin.proofs.map((proof, idx) => (
                <img
                  key={idx}
                  src={proof}
                  alt={`Proof ${idx + 1}`}
                  className="h-32 w-full object-cover rounded-xl shadow-md border border-gray-200 cursor-pointer hover:scale-105 transition"
                  onClick={() => setEnlargedProof(proof)}
                />
              ))}
            </div>

            <div className="flex justify-center gap-6 mt-6">
              <button
                onClick={() => handleAccept(selectedAdmin.id)}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-semibold transition"
              >
                <CheckIcon className="h-5 w-5" /> Accept
              </button>
              <button
                onClick={() => handleReject(selectedAdmin.id)}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-semibold transition"
              >
                <XCircleIcon className="h-5 w-5" /> Reject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {enlargedProof && (
        <div className="fixed inset-0 flex justify-center items-center z-50">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setEnlargedProof(null)}
          ></div>
          <div className="relative z-10 max-w-3xl w-full">
            <XMarkIcon
              className="h-8 w-8 text-white absolute top-4 right-4 cursor-pointer z-20"
              onClick={() => setEnlargedProof(null)}
            />
            <img
              src={enlargedProof}
              alt="Enlarged Proof"
              className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Accept_Admins;
