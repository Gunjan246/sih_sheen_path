'use client';

import Link from 'next/link';
import { useState } from 'react';
import CollegeMap from '@/components/CollegeMap';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function CollegesPage() {
  const [selectedCollegeId, setSelectedCollegeId] = useState<number | null>(null);
  
  // J&K Colleges data - matching the data in CollegeMap component
  const jkColleges = [
    {
      id: 4,
      name: 'Government College for Women, Srinagar',
      location: 'Srinagar',
      distance: 290,
      streams: ['Science', 'Arts', 'Commerce']
    },
    {
      id: 5,
      name: 'Amar Singh College, Srinagar',
      location: 'Srinagar',
      distance: 295,
      streams: ['Science', 'Arts']
    },
    {
      id: 6,
      name: 'Government Degree College, Baramulla',
      location: 'Baramulla',
      distance: 320,
      streams: ['Science', 'Arts', 'Commerce']
    },
    {
      id: 7,
      name: 'Government Degree College, Anantnag',
      location: 'Anantnag',
      distance: 260,
      streams: ['Science', 'Arts']
    },
    {
      id: 8,
      name: 'Government Degree College, Kupwara',
      location: 'Kupwara',
      distance: 350,
      streams: ['Science', 'Arts']
    },
    {
      id: 9,
      name: 'Government Degree College, Kargil',
      location: 'Kargil',
      distance: 380,
      streams: ['Science', 'Arts']
    }
  ];
  
  return (
    <DashboardLayout>
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            College Directory
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400 sm:mt-4">
            Explore colleges in Jammu & Kashmir and find the perfect fit for your academic journey
          </p>
        </div>

        {/* College Map Component */}
        <CollegeMap selectedCollegeId={selectedCollegeId} />

        {/* Colleges Grid */}
        <div className="mt-10 grid gap-5 max-w-lg mx-auto lg:grid-cols-3 lg:max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white col-span-full mb-4">Available Colleges in Jammu & Kashmir</h2>
          
          {/* College Card 1 */}
          <div 
            className="flex flex-col rounded-lg shadow-card dark:shadow-dark-card overflow-hidden border border-transparent dark:border-dark-700 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => setSelectedCollegeId(1)}
            id="college-1"
          >
            <div className="flex-shrink-0 bg-teal-500 h-3"></div>
            <div className="flex-1 bg-white dark:bg-dark-card p-6 flex flex-col justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Government Degree College
                </h3>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
                  Jammu Central, 5km away
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                    Science
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                    Arts
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/colleges/1"
                  className="text-sm font-medium text-teal-600 dark:text-teal-500 hover:text-teal-500 dark:hover:text-teal-400"
                >
                  View Details →
                </Link>
              </div>
            </div>
          </div>
          
          {/* College Card 2 */}
          <div 
            className="flex flex-col rounded-lg shadow-card dark:shadow-dark-card overflow-hidden border border-transparent dark:border-dark-700 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => setSelectedCollegeId(13)}
            id="college-13"
          >
            <div className="flex-shrink-0 bg-teal-500 h-3"></div>
            <div className="flex-1 bg-white dark:bg-dark-card p-6 flex flex-col justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Cluster University of Jammu
                </h3>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
                  Jammu, 6km away
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                    Science
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                    Arts
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full">
                    Commerce
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/colleges/13"
                  className="text-sm font-medium text-teal-600 dark:text-teal-500 hover:text-teal-500 dark:hover:text-teal-400"
                >
                  View Details →
                </Link>
              </div>
            </div>
          </div>
          
          {/* College Card 3 */}
          <div 
            className="flex flex-col rounded-lg shadow-card dark:shadow-dark-card overflow-hidden border border-transparent dark:border-dark-700 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => setSelectedCollegeId(16)}
            id="college-16"
          >
            <div className="flex-shrink-0 bg-teal-500 h-3"></div>
            <div className="flex-1 bg-white dark:bg-dark-card p-6 flex flex-col justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Central University of Jammu
                </h3>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
                  Jammu, 15km away
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                    Science
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                    Arts
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-full">
                    Management
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/colleges/16"
                  className="text-sm font-medium text-teal-600 dark:text-teal-500 hover:text-teal-500 dark:hover:text-teal-400"
                >
                  View Details →
                </Link>
              </div>
            </div>
          </div>
          
          {/* College Card 4 */}
          <div 
            className="flex flex-col rounded-lg shadow-card dark:shadow-dark-card overflow-hidden border border-transparent dark:border-dark-700 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => setSelectedCollegeId(14)}
            id="college-14"
          >
            <div className="flex-shrink-0 bg-teal-500 h-3"></div>
            <div className="flex-1 bg-white dark:bg-dark-card p-6 flex flex-col justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Shri Mata Vaishno Devi University
                </h3>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
                  Katra, 45km away
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                    Engineering
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                    Science
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-full">
                    Management
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/colleges/14"
                  className="text-sm font-medium text-teal-600 dark:text-teal-500 hover:text-teal-500 dark:hover:text-teal-400"
                >
                  View Details →
                </Link>
              </div>
            </div>
          </div>
          
          {/* College Card 5 */}
          <div 
            className="flex flex-col rounded-lg shadow-card dark:shadow-dark-card overflow-hidden border border-transparent dark:border-dark-700 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => setSelectedCollegeId(11)}
            id="college-11"
          >
            <div className="flex-shrink-0 bg-teal-500 h-3"></div>
            <div className="flex-1 bg-white dark:bg-dark-card p-6 flex flex-col justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  University of Kashmir
                </h3>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
                  Srinagar, 285km away
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                    Science
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                    Arts
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full">
                    Commerce
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-full">
                    Law
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/colleges/11"
                  className="text-sm font-medium text-teal-600 dark:text-teal-500 hover:text-teal-500 dark:hover:text-teal-400"
                >
                  View Details →
                </Link>
              </div>
            </div>
          </div>
          
          {/* College Card 6 */}
          <div 
            className="flex flex-col rounded-lg shadow-card dark:shadow-dark-card overflow-hidden border border-transparent dark:border-dark-700 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => setSelectedCollegeId(12)}
            id="college-12"
          >
            <div className="flex-shrink-0 bg-teal-500 h-3"></div>
            <div className="flex-1 bg-white dark:bg-dark-card p-6 flex flex-col justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  National Institute of Technology
                </h3>
                <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
                  Srinagar, 288km away
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full">
                    Engineering
                  </span>
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                    Technology
                  </span>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/colleges/12"
                  className="text-sm font-medium text-teal-600 dark:text-teal-500 hover:text-teal-500 dark:hover:text-teal-400"
                >
                  View Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}