'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Page() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Build a <span className="text-blue-400">Professional Resume</span> in Minutes
        </h1>

        <p className="mt-6 text-lg text-gray-300">
          Create, optimize, and export ATS-friendly resumes powered by AI. 
          Stand out and land your dream internship or job faster.
        </p>

        <div className="mt-10">
          <Link href="/builder">
            <button className="px-8 py-4 bg-blue-500 hover:bg-blue-600 transition-all rounded-2xl font-semibold text-lg shadow-lg">
              🚀 Build Your Resume
            </button>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-400">
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur">
            ⚡ Fast & Easy
          </div>
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur">
            🤖 AI Powered
          </div>
          <div className="p-4 rounded-xl bg-white/5 backdrop-blur">
            📄 PDF Export Ready
          </div>
        </div>
      </motion.div>
    </div>
  );
}