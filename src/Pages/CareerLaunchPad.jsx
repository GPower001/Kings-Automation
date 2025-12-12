import React from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "AI / Machine Learning (AI/ML)",
    description: "Master the foundations of Artificial Intelligence and build intelligent systems using Python, TensorFlow, and real-world datasets. This course takes you from zero to intermediate ML developer with hands-on labs.",
    training: [
      "Python for AI",
      "Machine Learning Algorithms",
      "Neural Networks & Deep Learning",
      "ML Model Deployment",
      "Real-Life Projects + Portfolio Build",
      "Certificate of Completion",
    ],
    link: "#",
  },
  {
    id: 2,
    title: "AI & Automation Engineering",
    description: "Learn how to design intelligent automated workflows using AI agents, automation tools, robotic process automation (RPA), and low/no-code systems like n8n, Zapier, and Make.",
    training: [
      "AI Agent Design",
      "Workflow Automation",
      "Process Optimization",
      "RPA with Industry Tools",
      "Business Automation Design",
      "Real-World Automation Projects",
    ],
    link: "#",
  },
  {
    id: 3,
    title: "AI Product Management",
    description: "Become a product leader capable of building, launching, and scaling AI-driven products. Learn strategy, AI system design, user research, data foundations, and product roadmap execution.",
    training: [
      "AI Product Foundations",
      "Product Strategy & Market Analysis",
      "AI Use Case Discovery",
      "Data & Model Integration",
      "Agile & Cross-Functional Team Leadership",
      "Capstone Product Case Study",
    ],
    link: "#",
  },
  {
    id: 4,
    title: "AI Data Analysis",
    description: "Learn how to extract insights from data using AI-enhanced tools. Master Power BI, SQL, Python, and modern AI copilots for analytics, reporting, and decision-making.",
    training: [
      "Data Cleaning & Preprocessing",
      "SQL for Data Work",
      "Python for Analytics",
      "Power BI Dashboarding",
      "AI-Enhanced Data Tools",
      "Real-World Data Projects",
    ],
    link: "#",
  },
  {
    id: 5,
    title: "Intelligent Business Automation",
    description: "Learn to integrate AI and automation into business processes for increased efficiency. Build solutions that combine AI decision-making with automated workflows.",
    training: [
      "Business Process Mapping",
      "AI-Driven Decision Automation",
      "Workflow Integration",
      "Low-Code/No-Code Automation Tools",
      "Enterprise Case Studies",
    ],
    link: "#",
  },
  {
    id: 6,
    title: "Automation & DevOps Engineering",
    description: "Learn to automate software deployment, monitoring, and maintenance using DevOps practices, CI/CD pipelines, and cloud automation tools.",
    training: [
      "DevOps Fundamentals",
      "CI/CD Automation",
      "Cloud Orchestration (AWS/Azure)",
      "Infrastructure as Code (IaC)",
      "Real-World Automation Projects",
    ],
    link: "#",
  },
  {
    id: 7,
    title: "Additional Courses",
    description: "Other Available Tracks",
    training: [
      "Prompt Engineering",
      "Generative AI Applications",
      "Business Intelligence & Reporting",
      "Advanced Python",
      "Automation for Business Operations",
    ],
    link: "#",
  },
];

export default function CareerLaunchpad() {
  return (
    <div className="bg-[#0b0b0d] text-white font-sans">

      {/* Hero Section */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold mb-6"
        >
          Become a Future-Ready Professional
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-lg md:text-xl mb-8 max-w-3xl mx-auto"
        >
          Master in-demand AI, automation, data, and product skills. Learn from industry experts. Build real-world projects. Launch your global tech career.
          We equip individuals with globally relevant skills in AI, automation, product, and data.
          Our training model is designed for practical execution, job readiness, and entrepreneurship.
        </motion.p>
        <motion.a
          whileHover={{ scale: 1.05 }}
          href="#courses"
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg"
        >
           Enroll Now Secure Your Seat
        </motion.a>
      </section>

      {/* Courses Section */}
<section id="courses" className="px-6 max-w-6xl mx-auto">
  <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16">Courses</h2>

  <div className="space-y-6">
    {courses.map((course) => (
      <motion.div
        key={course.id}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        whileHover={{
          scale: 1.03,
          boxShadow: "0 0 30px rgba(139,92,246,0.7)",
        }}
        className="bg-[#1a1a1d] p-6 rounded-2xl border border-gray-800 shadow-lg cursor-pointer group transition-all"
      >
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-semibold">{course.title}</h3>
          <ChevronDown className="transition-transform duration-300 group-hover:rotate-180" />
        </div>
        <p className="text-gray-400 mt-2">{course.description}</p>
        <ul className="mt-4 list-disc list-inside text-gray-300 space-y-1">
          {course.training.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <a
          href={course.link}
          className="inline-block mt-4 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-full font-semibold shadow-md"
        >
           Enroll in {course.title}
        </a>
      </motion.div>
    ))}
  </div>
</section>

      {/* Call to Action */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Start Your Career Transformation Today</h2>
        <p className="text-gray-300 mb-8">Your journey to becoming a global tech professional begins here.</p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a
            href="#courses"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg"
          >
             Enroll Now Limited Slots Available
          </a>
          <a
            href="#"
            className="bg-gray-700 hover:bg-gray-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg"
          >
             WhatsApp Support
          </a>
        </div>
      </section>
    </div>
  );
}
