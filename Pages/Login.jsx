import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserIcon,
  LockClosedIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/outline";
import { motion, AnimatePresence } from "framer-motion";

export default function Login() {
  const [activeTab, setActiveTab] = useState("student");

  return (
    <main className="bg-gradient-to-br from-blue-100 to-purple-100 text-slate-900 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 lg:p-12">
          {/* Tabs */}
          <div className="bg-gray-100 rounded-full p-1 flex relative overflow-hidden mb-8">
            <motion.div
              layout
              className={`absolute top-1 bottom-1 rounded-full transition-all`}
              animate={{
                x: activeTab === "student" ? 0 : "100%",
                width: "50%",
                backgroundColor: activeTab === "student" ? "#3b82f6" : "#ef4444", // blue for student, red for teacher
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            <button
              onClick={() => setActiveTab("student")}
              className={`w-1/2 rounded-full py-3 text-center font-bold text-lg relative z-10 transition-colors duration-300 ${
                activeTab === "student" ? "text-white" : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Student
            </button>
            <button
              onClick={() => setActiveTab("teacher")}
              className={`w-1/2 rounded-full py-3 text-center font-bold text-lg relative z-10 transition-colors duration-300 ${
                activeTab === "teacher" ? "text-white" : "text-gray-700 hover:text-red-600"
              }`}
            >
              Teacher
            </button>
          </div>

          {/* Forms */}
          <div className="mt-8 min-h-[320px]">
            <AnimatePresence mode="wait">
              {activeTab === "student" && (
                <div key="student">
                  <StudentSignInForm />
                </div>
              )}
              {activeTab === "teacher" && (
                <div key="teacher">
                  <TeacherSignInForm />
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}

// Student Form
function StudentSignInForm() {
  return (
    <form className="space-y-6">
      <h2 className="text-4xl font-extrabold text-center mb-8 text-blue-700">
        Student Sign In
      </h2>
      <div>
        <label htmlFor="student-identifier" className="block text-sm font-medium text-gray-700 mb-1">
          Roll Number / Mobile Number
        </label>
        <div className="relative">
          <DevicePhoneMobileIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-blue-500" />
          <input
            id="student-identifier"
            type="text"
            name="identifier"
            className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3 pl-10 text-base placeholder-gray-400"
            placeholder="Enter Roll No. or Mobile"
          />
        </div>
      </div>
      <div>
        <label htmlFor="student-password" className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <div className="relative">
          <LockClosedIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-blue-500" />
          <input
            id="student-password"
            type="password"
            name="password"
            className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3 pl-10 text-base placeholder-gray-400"
            placeholder="Password"
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 text-white py-3.5 font-bold text-lg hover:bg-blue-700 transition duration-200 ease-in-out flex items-center justify-center gap-2"
      >
        <UserIcon className="h-5 w-5" />
        Sign In
      </button>
      <p className="text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <Link
          to="/signup?role=student"
          className="font-bold text-blue-600 hover:text-blue-800 transition duration-200"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}

// Teacher Form
function TeacherSignInForm() {
  return (
    <form className="space-y-6">
      <h2 className="text-4xl font-extrabold text-center mb-8 text-red-700">
        Teacher Sign In
      </h2>
      <div>
        <label htmlFor="teacher-identifier" className="block text-sm font-medium text-gray-700 mb-1">
          Email / Mobile Number
        </label>
        <div className="relative">
          <DevicePhoneMobileIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-red-500" />
          <input
            id="teacher-identifier"
            type="text"
            name="identifier"
            className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-3 pl-10 text-base placeholder-gray-400"
            placeholder="Enter Email or Mobile"
          />
        </div>
      </div>
      <div>
        <label htmlFor="teacher-password" className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <div className="relative">
          <LockClosedIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-red-500" />
          <input
            id="teacher-password"
            type="password"
            name="password"
            className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 p-3 pl-10 text-base placeholder-gray-400"
            placeholder="Password"
          />
        </div>
      </div>
      <button
        type="submit"
        className="w-full rounded-xl bg-red-600 text-white py-3.5 font-bold text-lg hover:bg-red-700 transition duration-200 ease-in-out flex items-center justify-center gap-2"
      >
        <UserIcon className="h-5 w-5" />
        Sign In
      </button>
      <p className="text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <Link
          to="/signup?role=teacher"
          className="font-bold text-red-600 hover:text-red-800 transition duration-200"
        >
          Sign Up
        </Link>
      </p>
    </form>
  );
}
