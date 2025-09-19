import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { UserGroupIcon, BuildingLibraryIcon, AcademicCapIcon } from "@heroicons/react/24/outline";

const ADMIN_API_BASE_URL = "http://localhost:5000/api/admin";
const HOD_API_BASE_URL = "http://localhost:5000/api/hods";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

function Top_Admin_dashboard() {
  const [dashboardData, setDashboardData] = useState({
    totalColleges: 0,
    totalHODs: 0,
    totalFaculty: 0, // Placeholder, as no direct API for this yet
    totalStudents: 0, // Placeholder, as no direct API for this yet
    collegeDistribution: [], // Placeholder
    userGrowth: [], // Placeholder
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch total approved admins (representing colleges)
        const adminsResponse = await fetch(`${ADMIN_API_BASE_URL}/approved`);
        if (!adminsResponse.ok) {
          throw new Error(`HTTP error! status: ${adminsResponse.status} for admins`);
        }
        const adminsData = await adminsResponse.json();
        const totalColleges = adminsData.length; // Assuming each approved admin represents a college

        // Fetch total HODs
        const hodsResponse = await fetch(HOD_API_BASE_URL);
        if (!hodsResponse.ok) {
          throw new Error(`HTTP error! status: ${hodsResponse.status} for HODs`);
        }
        const hodsData = await hodsResponse.json();
        const totalHODs = hodsData.length;

        setDashboardData((prevData) => ({
          ...prevData,
          totalColleges,
          totalHODs,
        }));
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="p-8 text-center">Loading Dashboard Data...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-600">Error: {error}</div>;
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Top Admin Dashboard
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <BuildingLibraryIcon className="h-10 w-10 text-blue-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Colleges (Approved Admins)</h3>
            <p className="text-2xl font-bold text-gray-900">{dashboardData.totalColleges}</p>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <AcademicCapIcon className="h-10 w-10 text-green-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">HODs</h3>
            <p className="text-2xl font-bold text-gray-900">{dashboardData.totalHODs}</p>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <UserGroupIcon className="h-10 w-10 text-yellow-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Faculty (Placeholder)</h3>
            <p className="text-2xl font-bold text-gray-900">{dashboardData.totalFaculty}</p>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <UserGroupIcon className="h-10 w-10 text-red-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Students (Placeholder)</h3>
            <p className="text-2xl font-bold text-gray-900">{dashboardData.totalStudents}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Pie Chart */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">College Type Distribution (Placeholder)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dashboardData.collegeDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {dashboardData.collegeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">User Growth (Monthly) (Placeholder)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboardData.userGrowth} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="colleges" fill="#0088FE" />
              <Bar dataKey="hods" fill="#00C49F" />
              <Bar dataKey="faculty" fill="#FFBB28" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Top_Admin_dashboard;
