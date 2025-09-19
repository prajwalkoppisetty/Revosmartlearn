import React from "react";
import { Link } from "react-router-dom";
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
import { UserGroupIcon, AcademicCapIcon, BuildingLibraryIcon } from "@heroicons/react/24/outline";

const sampleData = {
  totalDepartments: 5,
  totalHODs: 10,
  totalFaculty: 120,
  totalStudents: 1500,
  departmentDistribution: [
    { name: "Engineering", value: 2 },
    { name: "Medical", value: 1 },
    { name: "Management", value: 2 },
  ],
  monthlyGrowth: [
    { month: "Jan", hods: 1, faculty: 5, students: 50 },
    { month: "Feb", hods: 2, faculty: 8, students: 60 },
    { month: "Mar", hods: 1, faculty: 10, students: 70 },
    { month: "Apr", hods: 1, faculty: 12, students: 100 },
  ],
};

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

function Admin_DashBoard() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        College Admin Dashboard
      </h1>

      {/* Admin Navigation */}
      <div className="mb-8 flex flex-wrap justify-center gap-4">
        
        <Link
          to="/view_hods"
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition duration-300 ease-in-out"
        >
          View HODs
        </Link>
        <Link
          to="/manage_hods"
          className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition duration-300 ease-in-out"
        >
          Manage HODs
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <BuildingLibraryIcon className="h-10 w-10 text-blue-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Departments</h3>
            <p className="text-2xl font-bold text-gray-900">{sampleData.totalDepartments}</p>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <AcademicCapIcon className="h-10 w-10 text-green-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">HODs</h3>
            <p className="text-2xl font-bold text-gray-900">{sampleData.totalHODs}</p>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <UserGroupIcon className="h-10 w-10 text-yellow-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Faculty</h3>
            <p className="text-2xl font-bold text-gray-900">{sampleData.totalFaculty}</p>
          </div>
        </div>
        <div className="bg-white shadow-md rounded-xl p-6 flex items-center gap-4">
          <UserGroupIcon className="h-10 w-10 text-red-500" />
          <div>
            <h3 className="text-lg font-semibold text-gray-700">Students</h3>
            <p className="text-2xl font-bold text-gray-900">{sampleData.totalStudents}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Pie Chart: Department Distribution */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Department Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sampleData.departmentDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {sampleData.departmentDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart: Monthly Growth */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Monthly Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={sampleData.monthlyGrowth}
              margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
            >
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="hods" fill="#00C49F" />
              <Bar dataKey="faculty" fill="#FFBB28" />
              <Bar dataKey="students" fill="#FF8042" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Admin_DashBoard;
