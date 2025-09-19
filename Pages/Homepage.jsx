  import React from "react";
  import { motion } from "framer-motion";
  import {
    UserGroupIcon,
    AcademicCapIcon,
    ComputerDesktopIcon,
    ChatBubbleBottomCenterTextIcon,
    ClockIcon,
    DocumentTextIcon,
    CheckCircleIcon,
  } from "@heroicons/react/24/outline";

  export default function Homepage() {
    const features = [
      {
        title: "For Administrators",
        icon: UserGroupIcon,
        description: "Register colleges, create branches, assign teachers, and monitor system-wide data securely.",
        color: "bg-cyan-100",
      },
      {
        title: "For Teachers",
        icon: AcademicCapIcon,
        description: "Manage attendance, results, assignments, and deliver smart interactive classes with AI/AV support.",
        color: "bg-emerald-100",
      },
      {
        title: "For Students",
        icon: ComputerDesktopIcon,
        description: "Track attendance, submit assignments, access results, and join AI/AR/VR-powered classes seamlessly.",
        color: "bg-blue-100",
      },
    ];

    const benefits = [
      { text: "Secure role-based logins with authentication", icon: CheckCircleIcon },
      { text: "Structured management of colleges, branches, and sections", icon: ClockIcon },
      { text: "Automated monthly reports for attendance and results", icon: DocumentTextIcon },
      { text: "Extra material and guidance for failed subjects", icon: ChatBubbleBottomCenterTextIcon },
      { text: "Smart classroom integration with discipline control", icon: AcademicCapIcon },
      { text: "AI tutors & chatbot for personalized learning", icon: UserGroupIcon },
      { text: "Accessible anywhere on desktop, tablet, and mobile devices", icon: ComputerDesktopIcon },
    ];

    return (
      <div className="bg-gradient-to-b from-cyan-50 to-blue-50 min-h-screen scroll-hidden">

        {/* Hero Section */}
        <section className="text-center py-20 px-4">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-cyan-700 mb-4"
          >
            Smart Education System
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg md:text-xl text-slate-700 max-w-3xl mx-auto mb-8"
          >
            A next-generation platform designed to simplify and enhance academic workflows for colleges, teachers, and students.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center gap-4 flex-wrap"
          >
            <a
              href="/signup"
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Get Started
            </a>
            <a
              href="#features"
              className="bg-white hover:bg-slate-100 text-cyan-700 px-6 py-3 rounded-xl font-semibold border border-cyan-600 transition"
            >
              Learn More
            </a>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-cyan-700 mb-12">
            Key Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className={`p-6 rounded-2xl shadow-lg ${feature.color} hover:scale-105 transform transition`}
              >
                <feature.icon className="h-12 w-12 text-cyan-700 mb-4" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-slate-700">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-cyan-100 to-blue-100">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-cyan-700 mb-12">
            Benefits at a Glance
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow hover:shadow-xl transition"
              >
                <benefit.icon className="h-8 w-8 text-cyan-600 flex-shrink-0" />
                <p className="text-slate-700 font-medium">{benefit.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-20 px-4 text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl font-bold text-cyan-700 mb-6"
          >
            Ready to Transform Education?
          </motion.h2>
          <motion.a
            href="/signup"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition"
          >
            Get Started Now
          </motion.a>
        </section>
      </div>
    );
  }
