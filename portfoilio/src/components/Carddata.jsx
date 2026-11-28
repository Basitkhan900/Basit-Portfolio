import React, { useState } from 'react'
import Card from './Card'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const Carddata = ({ data = [] }) => {
  const { isDark } = useTheme();
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 3;

  const totalPages = Math.ceil(data.length / projectsPerPage) || 1;
  const startIndex = (currentPage - 1) * projectsPerPage;
  const currentProjects = data.slice(startIndex, startIndex + projectsPerPage);

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div
      className="relative overflow-hidden py-24 px-6 transition-colors duration-300 bg-slate-200/25 dark:bg-transparent border-y border-slate-300/40 dark:border-transparent"
    >
      {/* Background Orbs */}
      <div
        className="orb orb-blue"
        style={{ width: 600, height: 600, top: "20%", left: "-200px" }}
      />
      <div
        className="orb orb-purple"
        style={{ width: 500, height: 500, bottom: "10%", right: "-150px" }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8">
        
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span
            className="inline-block text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-widest uppercase transition-colors"
            style={{
              background: isDark ? "rgba(139,92,246,0.15)" : "rgba(124,58,237,0.08)",
              border: isDark ? "1px solid rgba(139,92,246,0.35)" : "1px solid rgba(124,58,237,0.22)",
              color: isDark ? "#c084fc" : "#6d28d9",
              boxShadow: isDark ? "none" : "0 2px 8px rgba(124,58,237,0.06)",
            }}
          >
            ✦ Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight transition-colors duration-300">
            Featured{" "}
            <span className="gradient-text">
              Projects
            </span>
          </h2>
        </motion.div>

        {/* Cards Grid Container with Big Side Navigation Arrows (< and >) */}
        <div className="relative md:flex md:items-center md:justify-center md:gap-8 lg:gap-12 xl:gap-14">
          {/* Big Left Arrow Button (<) - Visible on tablet & desktop */}
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            aria-label="Previous Projects"
            className={`hidden md:flex flex-shrink-0 z-20 w-12 h-12 lg:w-16 lg:h-16 items-center justify-center rounded-2xl transition-all duration-300 ${
              currentPage === 1
                ? "opacity-20 cursor-not-allowed"
                : "hover:scale-110 active:scale-95 cursor-pointer hover:shadow-purple-500/40"
            }`}
            style={{
              background: isDark ? "rgba(12, 10, 21, 0.9)" : "#ffffff",
              border: isDark
                ? "2px solid rgba(139, 92, 246, 0.45)"
                : "2px solid rgba(203, 213, 225, 0.9)",
              color: isDark ? "#c084fc" : "#6d28d9",
              boxShadow: isDark
                ? "0 8px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(124, 58, 237, 0.25)"
                : "0 10px 25px -5px rgba(15, 23, 42, 0.1), 0 4px 10px rgba(124, 58, 237, 0.08)",
              backdropFilter: "blur(12px)",
            }}
          >
            <FaChevronLeft className="text-xl sm:text-2xl md:text-3xl" />
          </button>

          {/* Cards Grid with Page Transition */}
          <div className="flex-1 min-w-0 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
              >
                {currentProjects.map((item) => (
                  <Card
                    key={item.id}
                    image={item.image}
                    title={item.title}
                    disc={item.disc}
                    live={item.live}
                    githubLink={item.co}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Big Right Arrow Button (>) - Visible on tablet & desktop */}
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            aria-label="Next Projects"
            className={`hidden md:flex flex-shrink-0 z-20 w-12 h-12 lg:w-16 lg:h-16 items-center justify-center rounded-2xl transition-all duration-300 ${
              currentPage === totalPages
                ? "opacity-20 cursor-not-allowed"
                : "hover:scale-110 active:scale-95 cursor-pointer hover:shadow-purple-500/40"
            }`}
            style={{
              background: isDark ? "rgba(12, 10, 21, 0.9)" : "#ffffff",
              border: isDark
                ? "2px solid rgba(139, 92, 246, 0.45)"
                : "2px solid rgba(203, 213, 225, 0.9)",
              color: isDark ? "#c084fc" : "#6d28d9",
              boxShadow: isDark
                ? "0 8px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(124, 58, 237, 0.25)"
                : "0 10px 25px -5px rgba(15, 23, 42, 0.1), 0 4px 10px rgba(124, 58, 237, 0.08)",
              backdropFilter: "blur(12px)",
            }}
          >
            <FaChevronRight className="text-xl sm:text-2xl md:text-3xl" />
          </button>
        </div>

        {/* Bottom Pagination Controls */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <div className="flex items-center gap-2">
              {/* Mobile Left Arrow (<) - Shows on mobile */}
              <button
                onClick={handlePrev}
                disabled={currentPage === 1}
                aria-label="Previous Page"
                className={`md:hidden w-11 h-11 flex items-center justify-center rounded-xl text-lg font-bold transition-all duration-300 ${
                  currentPage === 1
                    ? "opacity-25 cursor-not-allowed"
                    : "hover:scale-105 active:scale-95 cursor-pointer shadow-md"
                }`}
                style={{
                  background: isDark ? "rgba(12, 10, 21, 0.9)" : "#ffffff",
                  border: isDark
                    ? "1.5px solid rgba(139, 92, 246, 0.45)"
                    : "1.5px solid rgba(203, 213, 225, 0.9)",
                  color: isDark ? "#c084fc" : "#6d28d9",
                  boxShadow: isDark
                    ? "0 4px 15px rgba(0, 0, 0, 0.4)"
                    : "0 2px 8px rgba(15, 23, 42, 0.06)",
                }}
              >
                <FaChevronLeft className="text-sm" />
              </button>

              {/* Page Number Buttons (1, 2, 3) */}
              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, index) => {
                  const page = index + 1;
                  const isActive = currentPage === page;
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      aria-label={`Go to page ${page}`}
                      className={`w-11 h-11 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "scale-105 shadow-md shadow-purple-500/25"
                          : "hover:scale-105"
                      }`}
                      style={{
                        background: isActive
                          ? "linear-gradient(135deg,#7c3aed,#4f46e5)"
                          : isDark
                          ? "rgba(255,255,255,0.04)"
                          : "#ffffff",
                        color: isActive ? "#ffffff" : isDark ? "#94a3b8" : "#475569",
                        border: isActive
                          ? "1px solid transparent"
                          : isDark
                          ? "1px solid rgba(255,255,255,0.08)"
                          : "1px solid rgba(203, 213, 225, 0.8)",
                      }}
                    >
                      {page}
                    </button>
                  );
                })}
              </div>

              {/* Mobile Right Arrow (>) - Shows on mobile */}
              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
                aria-label="Next Page"
                className={`md:hidden w-11 h-11 flex items-center justify-center rounded-xl text-lg font-bold transition-all duration-300 ${
                  currentPage === totalPages
                    ? "opacity-25 cursor-not-allowed"
                    : "hover:scale-105 active:scale-95 cursor-pointer shadow-md"
                }`}
                style={{
                  background: isDark ? "rgba(12, 10, 21, 0.9)" : "#ffffff",
                  border: isDark
                    ? "1.5px solid rgba(139, 92, 246, 0.45)"
                    : "1.5px solid rgba(203, 213, 225, 0.9)",
                  color: isDark ? "#c084fc" : "#6d28d9",
                  boxShadow: isDark
                    ? "0 4px 15px rgba(0, 0, 0, 0.4)"
                    : "0 2px 8px rgba(15, 23, 42, 0.06)",
                }}
              >
                <FaChevronRight className="text-sm" />
              </button>
            </div>

            {/* Current Page Summary */}
            <span className="text-xs font-medium text-slate-500 dark:text-gray-400">
              Showing {startIndex + 1}–{Math.min(startIndex + projectsPerPage, data.length)} of {data.length} Projects
            </span>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Carddata
