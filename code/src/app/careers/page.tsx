'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function CareersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Sample career data
  const careers = [
    {
      id: 1,
      title: 'Doctor',
      stream: 'Science',
      eligibility: 'Class 12 with PCB (Physics, Chemistry, Biology)',
      entranceExam: 'NEET-UG',
      salaryRange: '₹8,00,000 - ₹25,00,000 per annum',
      colleges: ['AIIMS Delhi', 'JIPMER Puducherry', 'CMC Vellore']
    },
    {
      id: 2,
      title: 'Engineer',
      stream: 'Science',
      eligibility: 'Class 12 with PCM (Physics, Chemistry, Mathematics)',
      entranceExam: 'JEE Main, JEE Advanced',
      salaryRange: '₹6,00,000 - ₹20,00,000 per annum',
      colleges: ['IIT Bombay', 'IIT Delhi', 'BITS Pilani']
    },
    {
      id: 3,
      title: 'Chartered Accountant',
      stream: 'Commerce',
      eligibility: 'Class 12 with Commerce',
      entranceExam: 'CA Foundation',
      salaryRange: '₹7,00,000 - ₹18,00,000 per annum',
      colleges: ['ICAI Centers Nationwide']
    },
    {
      id: 4,
      title: 'Lawyer',
      stream: 'Arts/Commerce',
      eligibility: 'Class 12 (Any Stream)',
      entranceExam: 'CLAT, AILET',
      salaryRange: '₹5,00,000 - ₹30,00,000 per annum',
      colleges: ['National Law School of India University', 'NALSAR University of Law']
    },
    {
      id: 5,
      title: 'Fashion Designer',
      stream: 'Arts',
      eligibility: 'Class 12 (Any Stream)',
      entranceExam: 'NIFT Entrance Exam, NID Entrance Exam',
      salaryRange: '₹4,00,000 - ₹15,00,000 per annum',
      colleges: ['National Institute of Fashion Technology', 'National Institute of Design']
    },
    {
      id: 6,
      title: 'Data Scientist',
      stream: 'Science/Commerce',
      eligibility: 'Class 12 with Mathematics',
      entranceExam: 'Various University Entrance Tests',
      salaryRange: '₹8,00,000 - ₹25,00,000 per annum',
      colleges: ['IIT Bombay', 'IIT Delhi', 'IISc Bangalore']
    }
  ];

  // Filter careers based on search query and selected category
  const filteredCareers = careers.filter(career => {
    const matchesSearch = career.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? career.stream.includes(selectedCategory) : true;
    return matchesSearch && matchesCategory;
  });

  // Categories for filtering
  const categories = ['Science', 'Commerce', 'Arts'];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Explore Careers
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400 sm:mt-4">
            Discover various career paths and opportunities
          </p>
        </div>
        
        {/* Search and Filter Section */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search Bar */}
          <div className="w-full md:w-1/2">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search careers..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md leading-5 bg-white dark:bg-dark-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                className={`px-4 py-2 text-sm font-medium rounded-md ${selectedCategory === category ? 'bg-primary-600 text-white dark:bg-primary-700' : 'bg-white dark:bg-dark-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700'} hover:bg-gray-50 dark:hover:bg-dark-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        {/* Careers Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {filteredCareers.length > 0 ? (
            filteredCareers.map((career) => (
              <div key={career.id} className="bg-white dark:bg-dark-card rounded-lg shadow-card dark:shadow-dark-card overflow-hidden border border-transparent dark:border-dark-700">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{career.title}</h3>
                    <span className="px-2 py-1 text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full">
                      {career.stream}
                    </span>
                  </div>
                  
                  <div className="mt-4 space-y-3">
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Eligibility</h4>
                      <p className="text-sm text-gray-900 dark:text-gray-200">{career.eligibility}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Entrance Exam</h4>
                      <p className="text-sm text-gray-900 dark:text-gray-200">{career.entranceExam}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Salary Range</h4>
                      <p className="text-sm text-gray-900 dark:text-gray-200">{career.salaryRange}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400">Top Colleges</h4>
                      <ul className="mt-1 text-sm text-gray-900 dark:text-gray-200">
                        {career.colleges.map((college, index) => (
                          <li key={index} className="flex items-center">
                            <svg className="h-3 w-3 text-primary-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            {college}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <button className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:bg-primary-700 dark:hover:bg-primary-600">
                      View Colleges
                      <svg className="ml-2 -mr-1 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No careers found</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Try adjusting your search or filter to find what you're looking for.</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}