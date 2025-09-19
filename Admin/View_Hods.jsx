import React, { useState, useEffect } from "react";
import { UserIcon } from "@heroicons/react/24/outline";

const API_BASE_URL = "http://localhost:5000/api/hods"; // Assuming your backend runs on port 5000

function ViewHODs() {
  const [hods, setHODs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHODs = async () => {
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
    };

    fetchHODs();
  }, []);

  if (loading) {
    return <div className="p-8 text-center">Loading HODs...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-600">Error: {error}</div>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">HODs</h1>

      {hods.length === 0 ? (
        <p className="text-center text-gray-600">No HODs found. Create one using the "Create HOD" link on the dashboard.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hods.map((hod) => (
            <div key={hod._id} className="bg-white shadow-md rounded-xl p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <UserIcon className="h-6 w-6 text-cyan-500" />
                <h3 className="font-semibold">{hod.name}</h3>
              </div>
              <p>Branch: {hod.branch}</p>
              <p>Gender: {hod.gender}</p>
              <p>Email: {hod.email}</p>
              <p>Phone: {hod.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewHODs;
