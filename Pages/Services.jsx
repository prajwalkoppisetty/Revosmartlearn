import React from "react";
import { motion } from "framer-motion";
import {
  UserGroupIcon,
  AcademicCapIcon,
  ComputerDesktopIcon,
  LockClosedIcon,
  DocumentTextIcon,
  ChatBubbleBottomCenterTextIcon,
} from "@heroicons/react/24/outline";

export default function Services() {
  const services = [
    {
      title: "Verified Admin Access",
      description:
        "Only authorized college admins can request access. Each request is verified using official documents before granting a unique access code.",
      icon: LockClosedIcon,
      color: "bg-cyan-100",
    },
    {
      title: "College & Branch Management",
      description:
        "Admins can register their college, add branches, and manage teachers & staff efficiently through a centralized dashboard.",
      icon: UserGroupIcon,
      color: "bg-emerald-100",
    },
    {
      title: "Teacher Tools",
      description:
        "Teachers can manage attendance, submit results, assign tasks, and conduct AI/AR/VR-enhanced classes with real-time analytics.",
      icon: AcademicCapIcon,
      color: "bg-blue-100",
    },
    {
      title: "Student Dashboard",
      description:
        "Students can track attendance, submit assignments, view results, and access extra learning material with AI tutoring support.",
      icon: ComputerDesktopIcon,
      color: "bg-purple-100",
    },
    {
      title: "Secure & Structured Workflow",
      description:
        "All actions are role-based with verified access, ensuring data integrity, security, and proper accountability at every step.",
      icon: DocumentTextIcon,
      color: "bg-pink-100",
    },
    {
      title: "Support & Guidance",
      description:
        "Our platform provides AI-assisted support, chatbots, and guidance for both students and teachers, making learning and management easier.",
      icon: ChatBubbleBottomCenterTextIcon,
      color: "bg-yellow-100",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-cyan-50 to-blue-50 min-h-screen px-4 py-20">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-cyan-700 mb-12">
        Our Services
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className={`p-6 rounded-2xl shadow-lg ${service.color} hover:scale-105 transform transition`}
          >
            <service.icon className="h-12 w-12 text-cyan-700 mb-4" />
            <h3 className="text-xl font-bold mb-2">{service.title}</h3>
            <p className="text-slate-700">{service.description}</p>
          </motion.div>
        ))}
      </div>

      <section className="mt-16 text-center">
        <h3 className="text-3xl font-semibold text-cyan-700 mb-4">
          Why Choose Our Platform?
        </h3>
        <p className="text-slate-700 max-w-3xl mx-auto text-lg">
          We provide a secure, verified, and AI-assisted educational ecosystem that connects colleges, teachers, and students efficiently. Our system ensures authenticity, accountability, and smart management, addressing the gaps in current education management systems.
        </p>
      </section>
    </div>
  );
}
