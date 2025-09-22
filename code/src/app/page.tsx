'use client';

// Removed i18n for now to fix build errors
// import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  // Removed i18n for now to fix build errors
  // const { t } = useTranslation('common');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
    </div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-dark-900 transition-colors duration-200">
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section id="home" className="relative text-white py-24 min-h-[700px] flex items-center overflow-hidden">
          {/* Full background student hero image - different positioning for desktop and mobile */}
          <div className="absolute inset-0 z-0 hidden md:block">
            <img 
              src="/images/student-hero.jpg" 
              alt="Student success" 
              className="w-full h-full object-cover object-top" 
              loading="eager"
            />
          </div>
          
          {/* Mobile version with different positioning */}
          <div className="absolute inset-0 z-0 md:hidden">
            <img 
              src="/images/student-hero.jpg" 
              alt="Student success" 
              className="w-full h-full object-cover object-[center_top]" 
              loading="eager"
            />
          </div>
          
          {/* Gradient overlay for text readability - different for desktop and mobile */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 dark:from-dark-900/80 to-transparent hidden md:block z-0"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 dark:from-dark-900/80 to-transparent md:hidden z-0"></div>
          <div className="relative container mx-auto px-4 z-10">
            {/* Left-aligned hero content with proper spacing */}
            <div className="flex flex-col items-start text-left mb-8 max-w-full sm:max-w-xl md:max-w-lg lg:max-w-xl xl:max-w-2xl relative">
              <h2 className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">Sheen Path</h2>
              <p className="text-xl mb-6">Your path to educational success</p>
              
              {/* Action buttons positioned directly below the title */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Link href="/login" className="inline-block py-3 px-6 rounded-full bg-gradient-to-r from-white to-blue-50 dark:from-dark-700 dark:to-dark-800 text-gray-800 dark:text-dark-50 font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Login
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Link href="/quiz" className="inline-block py-3 px-6 rounded-full bg-gradient-to-r from-primary-500 to-teal-500 dark:from-teal-600 dark:to-green-600 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Start Quiz
                  </Link>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Link href="/signup" className="inline-block py-3 px-6 rounded-full bg-gradient-to-r from-orange-400 to-red-500 dark:from-rust-500 dark:to-red-600 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Sign Up
                  </Link>
                </motion.div>
              </div>
            
              {/* Discover Your Path box - now left-aligned below the buttons */}
              <motion.div 
                className="bg-gradient-to-br from-white to-blue-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-lg p-6 w-full border border-blue-100 dark:border-dark-700 transition-colors duration-200"
                whileHover={{ boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.1), 0 8px 10px -6px rgba(59, 130, 246, 0.1)' }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-bold text-gray-800 dark:text-dark-50 mb-4">
                  <span className="bg-gradient-to-r from-primary-400 to-teal-400 dark:from-teal-500 dark:to-green-500 bg-clip-text text-transparent">Discover Your Path</span>
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-gray-700 dark:text-gray-300">
                  <motion.div 
                    className="flex items-center p-2 rounded-lg bg-white dark:bg-dark-800 shadow-sm transition-colors duration-200" 
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-400 to-teal-400 flex items-center justify-center text-white mr-2 shadow-sm">
                      <span role="img" aria-label="recommendations" className="text-lg">🧠</span>
                    </div>
                    <span className="text-sm font-medium">Personalized Recommendations</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center p-2 rounded-lg bg-white dark:bg-dark-800 shadow-sm transition-colors duration-200" 
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-teal-400 to-green-400 flex items-center justify-center text-white mr-2 shadow-sm">
                      <span role="img" aria-label="pathways" className="text-lg">🧭</span>
                    </div>
                    <span className="text-sm font-medium">Career Pathways</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center p-2 rounded-lg bg-white dark:bg-dark-800 shadow-sm transition-colors duration-200" 
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-primary-400 to-blue-400 flex items-center justify-center text-white mr-2 shadow-sm">
                      <span role="img" aria-label="colleges" className="text-lg">🎓</span>
                    </div>
                    <span className="text-sm font-medium">Government Colleges</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center p-2 rounded-lg bg-white dark:bg-dark-800 shadow-sm transition-colors duration-200" 
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <div className="h-8 w-8 rounded-full bg-gradient-to-r from-orange-400 to-red-400 flex items-center justify-center text-white mr-2 shadow-sm">
                      <span role="img" aria-label="notifications" className="text-lg">🔔</span>
                    </div>
                    <span className="text-sm font-medium">Admission Alerts</span>
                  </motion.div>
                </div>
                <motion.button 
                  className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-primary-500 to-teal-500 dark:from-teal-600 dark:to-green-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started
                </motion.button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="about" className="py-20 bg-gradient-to-b from-white to-blue-50 dark:from-dark-900 dark:to-dark-800 transition-colors duration-200">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-center mb-4 text-gray-800 dark:text-dark-50">How It Works</h2>
              <p className="text-center text-gray-600 dark:text-gray-300 mb-16 max-w-2xl mx-auto">Follow these three simple steps to discover your ideal career path</p>
            </motion.div>
            
            <div className="relative max-w-5xl mx-auto">
              {/* Desktop connecting arrows (hidden on mobile) */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-teal-300 to-blue-300 transform -translate-y-1/2 z-0"></div>
              
              <div className="hidden md:flex justify-between absolute top-1/2 left-[25%] right-[25%] transform -translate-y-1/2 z-10">
                <svg className="w-12 h-12 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                <svg className="w-12 h-12 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
                <motion.div 
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 text-center relative z-10 transition-colors duration-200"
                >
                  <div className="bg-gradient-to-r from-teal-400 to-teal-500 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 shadow-md">
                    <svg className="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="absolute -top-2 -left-2 bg-teal-500 rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                    <span className="text-lg font-bold text-white">1</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 dark:text-dark-50">Take the Quiz</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">Answer questions about your interests, strengths, and personality traits to help us understand you better</p>
                  
                  {/* Sample screenshot */}
                  <div className="mb-6 rounded-lg overflow-hidden shadow-md border border-gray-200 dark:border-dark-700">
                    <div className="bg-gray-100 dark:bg-dark-700 p-2 flex items-center justify-between border-b border-gray-200 dark:border-dark-600">
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Quiz Interface</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-dark-800 text-left">
                      <p className="text-sm font-medium mb-2 text-gray-800 dark:text-gray-200">Question 3 of 10:</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Which activity do you enjoy most?</p>
                      <div className="space-y-2 text-xs">
                        <div className="p-2 rounded border border-gray-200 dark:border-dark-600 hover:bg-blue-50 dark:hover:bg-dark-700 cursor-pointer transition-colors">Solving mathematical problems</div>
                        <div className="p-2 rounded border border-gray-200 dark:border-dark-600 hover:bg-blue-50 dark:hover:bg-dark-700 cursor-pointer transition-colors">Writing stories or essays</div>
                        <div className="p-2 rounded border border-gray-200 dark:border-dark-600 hover:bg-blue-50 dark:hover:bg-dark-700 cursor-pointer transition-colors">Conducting scientific experiments</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                    <span>Takes about 10 minutes</span>
                  </div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6"
                  >
                    <Link href="/quiz" className="inline-flex items-center text-teal-500 font-medium hover:text-teal-600">
                      Start Quiz
                      <svg className="ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </Link>
                  </motion.div>
                </motion.div>
                
                <motion.div 
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 text-center relative z-10 transition-colors duration-200"
                >
                  <div className="bg-gradient-to-r from-blue-400 to-blue-500 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 shadow-md">
                    <svg className="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                  </div>
                  <div className="absolute -top-2 -left-2 bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                    <span className="text-lg font-bold text-white">2</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 dark:text-dark-50">Get Recommendations</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">Receive personalized stream and career recommendations based on your unique profile</p>
                  
                  {/* Sample screenshot */}
                  <div className="mb-6 rounded-lg overflow-hidden shadow-md border border-gray-200 dark:border-dark-700">
                    <div className="bg-gray-100 dark:bg-dark-700 p-2 flex items-center justify-between border-b border-gray-200 dark:border-dark-600">
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Results Dashboard</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-dark-800 text-left">
                      <div className="flex items-center mb-2">
                        <div className="w-2/3 bg-blue-100 dark:bg-blue-900 rounded-full h-4 mr-2">
                          <div className="bg-blue-500 h-4 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        <span className="text-xs font-medium">Science 85%</span>
                      </div>
                      <div className="flex items-center mb-2">
                        <div className="w-2/3 bg-green-100 dark:bg-green-900 rounded-full h-4 mr-2">
                          <div className="bg-green-500 h-4 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                        <span className="text-xs font-medium">Commerce 65%</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2/3 bg-purple-100 dark:bg-purple-900 rounded-full h-4 mr-2">
                          <div className="bg-purple-500 h-4 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                        <span className="text-xs font-medium">Arts 45%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <span>Personalized to your strengths</span>
                  </div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6"
                  >
                    <Link href="/dashboard" className="inline-flex items-center text-blue-500 font-medium hover:text-blue-600">
                      View Sample
                      <svg className="ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </Link>
                  </motion.div>
                </motion.div>
                
                <motion.div 
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-white dark:bg-dark-800 rounded-xl shadow-lg p-8 text-center relative z-10 transition-colors duration-200"
                >
                  <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 shadow-md">
                    <svg className="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="absolute -top-2 -left-2 bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                    <span className="text-lg font-bold text-white">3</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 dark:text-dark-50">Explore Options</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">Find colleges, courses, and career paths that match your profile and interests</p>
                  
                  {/* Sample screenshot */}
                  <div className="mb-6 rounded-lg overflow-hidden shadow-md border border-gray-200 dark:border-dark-700">
                    <div className="bg-gray-100 dark:bg-dark-700 p-2 flex items-center justify-between border-b border-gray-200 dark:border-dark-600">
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">College Directory</div>
                    </div>
                    <div className="p-3 bg-white dark:bg-dark-800 text-left">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-gray-800 dark:text-gray-200">Delhi University</span>
                        <span className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-2 py-0.5 rounded">Science</span>
                      </div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-gray-800 dark:text-gray-200">Jamia Millia Islamia</span>
                        <span className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-2 py-0.5 rounded">Commerce</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-800 dark:text-gray-200">Aligarh Muslim University</span>
                        <span className="text-xs bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 px-2 py-0.5 rounded">Arts</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                    </svg>
                    <span>500+ colleges in our directory</span>
                  </div>
                  
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6"
                  >
                    <Link href="/colleges" className="inline-flex items-center text-orange-500 font-medium hover:text-orange-600">
                      Browse Colleges
                      <svg className="ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </Link>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
        
        {/* The Challenge Section */}
        <section id="challenges" className="py-20 bg-gradient-to-b from-blue-50 to-white dark:from-dark-800 dark:to-dark-900 transition-colors duration-200">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold mb-4 dark:text-dark-50">The Challenge</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">Why students need better guidance for their academic and career decisions</p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <motion.div 
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.1), 0 8px 10px -6px rgba(59, 130, 246, 0.1)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-b from-blue-50 to-white dark:from-dark-800 dark:to-dark-900 rounded-xl shadow-md p-8 border border-blue-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="rounded-full bg-blue-100 p-4 shadow-inner">
                    <svg className="h-8 w-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 dark:text-dark-50">Lack of Information</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center">Students often make decisions without complete knowledge of available options and their implications</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(245, 158, 11, 0.1), 0 8px 10px -6px rgba(245, 158, 11, 0.1)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-b from-orange-50 to-white dark:from-dark-800 dark:to-dark-900 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-orange-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="rounded-full bg-orange-100 p-4 shadow-inner">
                    <svg className="h-8 w-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 dark:text-dark-50">Mismatched Choices</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center">Many students end up in streams and careers that don't align with their aptitudes and interests</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(16, 185, 129, 0.1), 0 8px 10px -6px rgba(16, 185, 129, 0.1)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-b from-green-50 to-white dark:from-dark-800 dark:to-dark-900 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-green-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="rounded-full bg-green-100 p-4 shadow-inner">
                    <svg className="h-8 w-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 dark:text-dark-50">Missed Opportunities</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center">Critical deadlines and opportunities are often missed due to lack of timely information</p>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(236, 72, 153, 0.1), 0 8px 10px -6px rgba(236, 72, 153, 0.1)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-b from-pink-50 to-white dark:from-dark-800 dark:to-dark-900 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-pink-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="rounded-full bg-pink-100 p-4 shadow-inner">
                    <svg className="h-8 w-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 dark:text-dark-50">Confusing Pathways</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center">The connection between courses, degrees, and career outcomes is often unclear</p>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Why We Stand Out Section */}
        <section id="why" className="py-16 bg-gradient-to-b from-white to-blue-50 dark:from-dark-900 dark:to-dark-800 transition-colors duration-200">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-teal-500 bg-clip-text text-transparent">🌟 Why We Stand Out</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">With us, it's not just about answers—it's about confidence, clarity, and choices that last.</p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-blue-100 dark:border-dark-700 relative overflow-hidden transition-colors duration-200"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-100 to-transparent opacity-50 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-4 text-center">📉</div>
                  <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-primary-500 to-blue-500 bg-clip-text text-transparent">High Dropout Rates, Solved</h3>
                  <p className="text-gray-600 dark:text-gray-300">With more than 30% of students dropping out due to lack of proper guidance, our platform bridges the gap by offering clear, personalized roadmaps to keep learners motivated.</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-teal-100 dark:border-dark-700 relative overflow-hidden transition-colors duration-200"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-teal-100 to-transparent opacity-50 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-4 text-center">⏱️</div>
                  <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-teal-500 to-green-500 bg-clip-text text-transparent">Less Questions, Less Time</h3>
                  <p className="text-gray-600 dark:text-gray-300">Unlike lengthy and exhausting career tests, our system uses smart, adaptive questioning to give accurate insights in minutes, not hours.</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-orange-100 dark:border-dark-700 relative overflow-hidden transition-colors duration-200"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-100 to-transparent opacity-50 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-4 text-center">🎯</div>
                  <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Better, Personalized Results</h3>
                  <p className="text-gray-600 dark:text-gray-300">Instead of generic suggestions, we deliver data-backed, tailor-made recommendations that truly align with a student's skills, interests, and future goals.</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-purple-100 dark:border-dark-700 relative overflow-hidden transition-colors duration-200 md:col-span-2 lg:col-span-1"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-100 to-transparent opacity-50 rounded-full -mr-12 -mt-12"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-4 text-center">🤝</div>
                  <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Guidance That Stays With You</h3>
                  <p className="text-gray-600 dark:text-gray-300">From picking the right stream to tracking progress, we ensure you never feel lost in your educational journey.</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                className="bg-gradient-to-r from-primary-500 to-teal-500 rounded-xl shadow-lg p-8 relative overflow-hidden md:col-span-2 lg:col-span-2"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-4 text-white">👉</div>
                  <h3 className="text-2xl font-bold mb-3 text-white">With us, it's not just about answers</h3>
                  <p className="text-white text-lg">It's about confidence, clarity, and choices that last.</p>
                  <motion.div 
                    className="mt-6"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Link href="/quiz" className="inline-flex items-center px-6 py-3 rounded-full bg-white text-primary-500 font-medium shadow-md hover:shadow-lg transition-all duration-300">
                      Start Your Journey
                      <svg className="ml-2 h-5 w-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Key Features Section */}
        <section id="features" className="py-16 bg-white dark:bg-dark-900 transition-colors duration-200">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4 dark:text-dark-50">Key Features</h2>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto">Discover how our platform can help you make informed decisions about your future</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-white to-blue-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-blue-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-primary-400 to-teal-400 flex items-center justify-center shadow-md">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-primary-500 to-teal-500 bg-clip-text text-transparent">Aptitude Assessment</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6">Take comprehensive tests to discover your natural strengths and abilities</p>
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/quiz" className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary-500 to-teal-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Try Now
                    <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-white to-purple-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-purple-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400 flex items-center justify-center shadow-md">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">Study Resources Hub</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6">Access a comprehensive collection of study materials, guides, and resources</p>
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/resources" className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Explore Resources
                    <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-white to-teal-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-teal-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-teal-400 to-green-400 flex items-center justify-center shadow-md">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-teal-500 to-green-500 bg-clip-text text-transparent">Stream Recommendations</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6">Get personalized academic stream suggestions based on your aptitude and interests</p>
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/dashboard" className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-teal-500 to-green-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Explore
                    <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-white to-orange-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-orange-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-orange-400 to-red-400 flex items-center justify-center shadow-md">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Explore Careers</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6">Explore careers that align with your personality, skills, and aspirations</p>
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/careers" className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Discover
                    <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-white to-blue-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-blue-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-400 to-primary-400 flex items-center justify-center shadow-md">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-blue-500 to-primary-500 bg-clip-text text-transparent">College Directory</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6">Find colleges and universities that offer programs matching your career goals</p>
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/colleges" className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-primary-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Browse
                    <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-white to-green-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-green-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-green-400 to-teal-400 flex items-center justify-center shadow-md">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-green-500 to-teal-500 bg-clip-text text-transparent">Progress Tracking</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6">Monitor your journey and track your growth with detailed analytics</p>
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/dashboard" className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-teal-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Track
                    <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-white to-purple-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-purple-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center shadow-md">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Multilingual Support</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6">Access all features in both English and Urdu languages</p>
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/" className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Change Language
                    <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-white to-yellow-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-yellow-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-yellow-400 to-amber-400 flex items-center justify-center shadow-md">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-6h11v6zm0-8H4V6h11v4zm5 8h-4V6h4v12z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-yellow-500 to-amber-500 bg-clip-text text-transparent">News & Updates</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6">Stay informed with the latest educational news and career opportunities</p>
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/news" className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Read More
                    <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-white to-pink-50 dark:from-dark-card dark:to-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-pink-100 dark:border-dark-700 transition-colors duration-200"
              >
                <div className="flex justify-center mb-6">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center shadow-md">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-3 bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">Parent Dashboard</h3>
                <p className="text-gray-600 dark:text-gray-300 text-center mb-6">Monitor your child's progress and get involved in their educational journey</p>
                <motion.div 
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/parent-dashboard" className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300">
                    Access
                    <svg className="ml-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Student Success Stories Section */}
        <section id="stories" className="py-16 bg-gradient-to-b from-white to-blue-50 dark:from-dark-900 dark:to-dark-800 transition-colors duration-200">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-teal-500 bg-clip-text text-transparent">Student Success Stories</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">Hear from students who transformed their academic journey with our guidance</p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-blue-100 dark:border-dark-700 relative transition-colors duration-200"
              >
                <div className="absolute top-0 right-0 p-2">
                  <div className="flex items-center bg-blue-50 dark:bg-blue-900/30 rounded-full px-3 py-1">
                    <span className="text-blue-600 dark:text-blue-400 font-medium mr-1">4.9</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center mb-6">
                  <div className="relative h-24 w-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <Image 
                      src="/images/testimonials/priya-sharma.svg" 
                      alt="Priya Sharma" 
                      fill 
                      className="object-cover"
                    />
                  </div>
                </div>
                
                <div className="absolute top-20 right-4 text-4xl text-blue-200 opacity-50">❝</div>
                <p className="text-gray-600 dark:text-gray-300 italic mb-6">"The career quiz helped me discover my aptitude for data science, which I had never considered before. Now I'm pursuing a degree in computer science with a specialization in AI and data analytics."</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-100">Priya Sharma</h4>
                    <p className="text-sm text-blue-600">Computer Science Student</p>
                  </div>
                  <div className="flex items-center bg-green-100 dark:bg-green-900/30 rounded-full px-3 py-1">
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">+42% Career Clarity</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-100 dark:border-dark-700">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Before Sheen Path:</span>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Undecided</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-500 dark:text-gray-400">After Sheen Path:</span>
                    <span className="font-medium text-blue-600 dark:text-blue-400">Data Science @ IIT Delhi</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-teal-100 dark:border-dark-700 relative transition-colors duration-200"
              >
                <div className="absolute top-0 right-0 p-2">
                  <div className="flex items-center bg-teal-50 dark:bg-teal-900/30 rounded-full px-3 py-1">
                    <span className="text-teal-600 dark:text-teal-400 font-medium mr-1">4.8</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center mb-6">
                  <div className="relative h-24 w-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <Image 
                      src="/images/testimonials/ravi-patel.svg" 
                      alt="Ravi Patel" 
                      fill 
                      className="object-cover"
                    />
                  </div>
                </div>
                
                <div className="absolute top-20 right-4 text-4xl text-teal-200 opacity-50">❝</div>
                <p className="text-gray-600 dark:text-gray-300 italic mb-6">"The college directory feature helped me find a government college near my hometown that offers a specialized program in biotechnology. I wouldn't have known about this opportunity otherwise."</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-100">Ravi Patel</h4>
                    <p className="text-sm text-teal-600">Biotechnology Student</p>
                  </div>
                  <div className="flex items-center bg-green-100 dark:bg-green-900/30 rounded-full px-3 py-1">
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">Saved ₹1.2L in fees</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-100 dark:border-dark-700">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Before Sheen Path:</span>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Private College</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-500 dark:text-gray-400">After Sheen Path:</span>
                    <span className="font-medium text-teal-600 dark:text-teal-400">Govt. Biotech Institute</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white dark:bg-dark-800 rounded-xl shadow-card dark:shadow-dark-card p-8 border border-orange-100 dark:border-dark-700 relative transition-colors duration-200"
              >
                <div className="absolute top-0 right-0 p-2">
                  <div className="flex items-center bg-orange-50 dark:bg-orange-900/30 rounded-full px-3 py-1">
                    <span className="text-orange-600 dark:text-orange-400 font-medium mr-1">5.0</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center mb-6">
                  <div className="relative h-24 w-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <Image 
                      src="/images/testimonials/amit-kumar.svg" 
                      alt="Amit Kumar" 
                      fill 
                      className="object-cover"
                    />
                  </div>
                </div>
                
                <div className="absolute top-20 right-4 text-4xl text-orange-200 opacity-50">❝</div>
                <p className="text-gray-600 dark:text-gray-300 italic mb-6">"I was about to choose engineering because of family pressure, but the aptitude test showed my strengths in creative fields. Now I'm studying design and have never been happier with my choice."</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-100">Amit Kumar</h4>
                    <p className="text-sm text-orange-600">Design Student</p>
                  </div>
                  <div className="flex items-center bg-green-100 dark:bg-green-900/30 rounded-full px-3 py-1">
                    <span className="text-green-600 dark:text-green-400 text-sm font-medium">+87% Satisfaction</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-100 dark:border-dark-700">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Before Sheen Path:</span>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Engineering</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-500 dark:text-gray-400">After Sheen Path:</span>
                    <span className="font-medium text-orange-600 dark:text-orange-400">NID Ahmedabad</span>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="mt-12 text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-primary-500 to-teal-500 text-white font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300"
              >
                Read More Success Stories
              </motion.button>
            </div>
          </div>
        </section>
        
        {/* Feedback Section */}
        <section id="feedback" className="py-16 bg-gradient-to-b from-blue-50 to-white dark:from-dark-800 dark:to-dark-900 transition-colors duration-200">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent">We Value Your Feedback</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">Help us improve our platform to better serve students across India</p>
            </motion.div>
            
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feedback Form Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="md:col-span-2 bg-white dark:bg-dark-800 rounded-2xl shadow-card dark:shadow-dark-card p-8 border border-blue-100 dark:border-dark-700 relative overflow-hidden transition-colors duration-200"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-100 to-transparent opacity-50 rounded-full -mr-32 -mt-32 z-0"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-100 to-transparent opacity-50 rounded-full -ml-32 -mb-32 z-0"></div>
                
                <div className="relative z-10">
                  <form className="space-y-6">
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                      <div className="group">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-all duration-300 group-focus-within:text-primary-500">Your Name</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors duration-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <input 
                            type="text" 
                            id="name" 
                            className="w-full pl-10 pr-4 py-3 border border-blue-200 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-blue-50 dark:bg-dark-700 bg-opacity-50" 
                            placeholder="Enter your name" 
                          />
                        </div>
                      </div>
                      <div className="group">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-all duration-300 group-focus-within:text-primary-500">Email Address</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors duration-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                            </svg>
                          </div>
                          <input 
                            type="email" 
                            id="email" 
                            className="w-full pl-10 pr-4 py-3 border border-blue-200 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-blue-50 dark:bg-dark-700 bg-opacity-50" 
                            placeholder="Enter your email" 
                          />
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="group"
                    >
                      <label htmlFor="feedback" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 transition-all duration-300 group-focus-within:text-primary-500">Your Feedback</label>
                      <div className="relative">
                        <div className="absolute top-3 left-3 flex items-center pointer-events-none">
                          <svg className="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors duration-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <textarea 
                          id="feedback" 
                          rows={4} 
                          className="w-full pl-10 pr-4 py-3 border border-blue-200 dark:border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 bg-blue-50 dark:bg-dark-700 bg-opacity-50" 
                          placeholder="Share your thoughts, suggestions, or experiences"
                        ></textarea>
                      </div>
                    </motion.div>
                    
                    <motion.div 
                      className="flex items-center space-x-2 mb-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.45 }}
                    >
                      <div className="flex items-center h-5">
                        <input
                          id="newsletter"
                          type="checkbox"
                          className="h-4 w-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500 transition duration-150 ease-in-out"
                        />
                      </div>
                      <label htmlFor="newsletter" className="text-sm text-gray-600 dark:text-gray-400">
                        Subscribe to our newsletter for updates
                      </label>
                    </motion.div>
                    
                    <motion.div 
                      className="text-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      <motion.button 
                        type="submit" 
                        className="px-8 py-3 rounded-full bg-gradient-to-r from-primary-500 to-purple-500 text-white font-medium shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center mx-auto"
                        whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>Submit Feedback</span>
                        <svg className="ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </motion.button>
                    </motion.div>
                  </form>
                </div>
              </motion.div>
              
              {/* Contact Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl shadow-card p-8 text-white relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full opacity-10 -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full opacity-10 -ml-32 -mb-32"></div>
                
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-6">Contact Information</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center mr-3">
                        <svg className="h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium mb-1">Address</p>
                        <p className="text-sm opacity-80">123 Education Lane, New Delhi, India</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center mr-3">
                        <svg className="h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium mb-1">Phone</p>
                        <p className="text-sm opacity-80">+91 98765 43210</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-10 w-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center mr-3">
                        <svg className="h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium mb-1">Email</p>
                        <p className="text-sm opacity-80">contact@sheenpath.edu</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-white border-opacity-20">
                    <h4 className="font-medium mb-4">Follow Us</h4>
                    <div className="flex space-x-3">
                      <motion.a 
                        href="#" 
                        className="h-10 w-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center hover:bg-opacity-30 transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                        </svg>
                      </motion.a>
                      <motion.a 
                        href="#" 
                        className="h-10 w-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center hover:bg-opacity-30 transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                        </svg>
                      </motion.a>
                      <motion.a 
                        href="#" 
                        className="h-10 w-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center hover:bg-opacity-30 transition-all duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                        </svg>
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className=" text-white py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-blue-500 to-purple-500"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl opacity-10 -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-10 -ml-32 -mb-32"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Trusted By Section - Above the main footer content */}
            <div className="col-span-1 md:col-span-2 lg:col-span-4 mb-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-gray-800 bg-opacity-50 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-semibold mb-6 text-center bg-gradient-to-r from-primary-400 to-blue-400 bg-clip-text text-transparent">Trusted By</h3>
                <div className="flex flex-wrap justify-center items-center gap-8">
                  {/* University Logos - Using SVG for better quality */}
                  <motion.div whileHover={{ scale: 1.05 }} className="h-12 w-32 bg-white bg-opacity-10 rounded-md flex items-center justify-center px-4">
                    <span className="text-white font-semibold">Delhi University</span>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} className="h-12 w-32 bg-white bg-opacity-10 rounded-md flex items-center justify-center px-4">
                    <span className="text-white font-semibold">IIT Mumbai</span>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} className="h-12 w-32 bg-white bg-opacity-10 rounded-md flex items-center justify-center px-4">
                    <span className="text-white font-semibold">AIIMS</span>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} className="h-12 w-32 bg-white bg-opacity-10 rounded-md flex items-center justify-center px-4">
                    <span className="text-white font-semibold">NIT Srinagar</span>
                  </motion.div>
                </div>
              </motion.div>
            </div>
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-blue-400 bg-clip-text text-transparent">Sheen Path</h2>
                <p className="text-gray-300 mb-6">Your one-stop personalized career & education advisor</p>
                <div className="flex space-x-5">
                  <motion.a 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors"
                    whileHover={{ scale: 1.2, color: "#4267B2" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
                    </svg>
                  </motion.a>
                  <motion.a 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors"
                    whileHover={{ scale: 1.2, color: "#1DA1F2" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                    </svg>
                  </motion.a>
                  <motion.a 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors"
                    whileHover={{ scale: 1.2, color: "#333" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 8.2c-4.4 0-8 3.6-8 8 0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4V22c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.7 3.9.3.4.6.9.6 1.6v2.2c0 .2.1.5.6.4 3.2-1.1 5.5-4.1 5.5-7.6-.1-4.4-3.7-8-8.1-8z"/>
                    </svg>
                  </motion.a>
                  <motion.a 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors"
                    whileHover={{ scale: 1.2, color: "#0077B5" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                  </motion.a>
                </div>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-blue-300">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Link href="/" className="text-gray-300 hover:text-white transition-colors flex items-center">
                      <svg className="h-3 w-3 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      Home
                    </Link>
                  </motion.div>
                </li>
                <li>
                  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Link href="/quiz" className="text-gray-300 hover:text-white transition-colors flex items-center">
                      <svg className="h-3 w-3 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      Career Quiz
                    </Link>
                  </motion.div>
                </li>
                <li>
                  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Link href="/colleges" className="text-gray-300 hover:text-white transition-colors flex items-center">
                      <svg className="h-3 w-3 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      College Directory
                    </Link>
                  </motion.div>
                </li>
                <li>
                  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors flex items-center">
                      <svg className="h-3 w-3 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      Dashboard
                    </Link>
                  </motion.div>
                </li>
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-purple-300">Resources</h3>
              <ul className="space-y-3">
                <li>
                  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors flex items-center">
                      <svg className="h-3 w-3 mr-2 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      Blog
                    </a>
                  </motion.div>
                </li>
                <li>
                  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors flex items-center">
                      <svg className="h-3 w-3 mr-2 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      Career Guides
                    </a>
                  </motion.div>
                </li>
                <li>
                  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors flex items-center">
                      <svg className="h-3 w-3 mr-2 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      Scholarship Updates
                    </a>
                  </motion.div>
                </li>
                <li>
                  <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 300 }}>
                    <a href="#" className="text-gray-300 hover:text-white transition-colors flex items-center">
                      <svg className="h-3 w-3 mr-2 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                      FAQ
                    </a>
                  </motion.div>
                </li>
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-teal-300">Contact Us</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-gray-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-gray-400">Jammu and Kashmir, India</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-gray-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-400">contact@sheenpath.edu.in</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-6 w-6 text-gray-400 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-gray-400">+91 12345 67890</span>
                </li>
              </ul>
              
              <motion.button
                className="mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-teal-400 hover:from-teal-600 hover:to-teal-500 text-white py-2 px-4 rounded-lg w-full transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Live Chat Support
              </motion.button>
            </motion.div>
          </div>
          
          <div className="border-t border-gray-700 mt-10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                <p className="text-sm text-gray-400">
                  © {new Date().getFullYear()} Sheen Path. All rights reserved.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                <Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
                <Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </Link>
                <Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Cookie Policy
                </Link>
                <Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Sitemap
                </Link>
                <Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Accessibility
                </Link>
              </div>
            </div>
            <div className="mt-4 text-center text-xs text-gray-500">
              <p>Designed with ❤️ for Indian students</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
