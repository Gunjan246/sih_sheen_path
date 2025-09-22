'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Sample resources data
  const resources = [
    {
      id: 1,
      title: 'Mathematics NCERT Solutions',
      subject: 'Mathematics',
      type: 'PDF',
      category: 'class10',
      downloadUrl: '#',
    },
    {
      id: 2,
      title: 'Science Notes - Physics, Chemistry, Biology',
      subject: 'Science',
      type: 'Notes',
      category: 'class10',
      downloadUrl: '#',
    },
    {
      id: 3,
      title: 'English Literature Summary',
      subject: 'English',
      type: 'PDF',
      category: 'class10',
      downloadUrl: '#',
    },
    {
      id: 4,
      title: 'Mathematics Previous Year Papers (2018-2023)',
      subject: 'Mathematics',
      type: 'Past Papers',
      category: 'class12',
      downloadUrl: '#',
    },
    {
      id: 5,
      title: 'Physics Complete Notes',
      subject: 'Physics',
      type: 'Notes',
      category: 'class12',
      downloadUrl: '#',
    },
    {
      id: 6,
      title: 'Chemistry Formula Sheet',
      subject: 'Chemistry',
      type: 'PDF',
      category: 'class12',
      downloadUrl: '#',
    },
    {
      id: 7,
      title: 'JEE Main 2023 Question Paper with Solutions',
      subject: 'JEE',
      type: 'Past Papers',
      category: 'entrance',
      downloadUrl: '#',
    },
    {
      id: 8,
      title: 'NEET Biology Complete Study Material',
      subject: 'Biology',
      type: 'Notes',
      category: 'entrance',
      downloadUrl: '#',
    },
    {
      id: 9,
      title: 'JEE Advanced Physics Mock Test',
      subject: 'Physics',
      type: 'Mock Test',
      category: 'entrance',
      downloadUrl: '#',
    },
    {
      id: 10,
      title: 'NEET Chemistry Practice Questions',
      subject: 'Chemistry',
      type: 'Mock Test',
      category: 'entrance',
      downloadUrl: '#',
    },
    {
      id: 11,
      title: 'Social Science Map Work',
      subject: 'Social Science',
      type: 'PDF',
      category: 'class10',
      downloadUrl: '#',
    },
    {
      id: 12,
      title: 'Computer Science Programming Examples',
      subject: 'Computer Science',
      type: 'Notes',
      category: 'class12',
      downloadUrl: '#',
    },
  ];

  // Filter resources based on search query and selected category
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          resource.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? resource.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  // Categories for filtering
  const categories = [
    { id: 'class10', name: 'Class 10' },
    { id: 'class12', name: 'Class 12' },
    { id: 'entrance', name: 'Entrance Exams' },
  ];

  // Resource types for badge colors
  const typeColors: Record<string, string> = {
    'PDF': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'Notes': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'Past Papers': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    'Mock Test': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  };

  return (
    <DashboardLayout>
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Study Resources Hub
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400 sm:mt-4">
            Free study materials, past papers, notes and mock tests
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
                placeholder="Search resources..."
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
                key={category.id}
                onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md ${selectedCategory === category.id ? 'bg-primary-600 text-white dark:bg-primary-700' : 'bg-white dark:bg-dark-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700'} hover:bg-gray-50 dark:hover:bg-dark-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        
        {/* Resources Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.length > 0 ? (
            filteredResources.map((resource) => (
              <div key={resource.id} className="bg-white dark:bg-dark-card rounded-lg shadow-card dark:shadow-dark-card overflow-hidden border border-transparent dark:border-dark-700">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{resource.title}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${typeColors[resource.type]}`}>
                      {resource.type}
                    </span>
                  </div>
                  
                  <div className="mt-4 flex items-center">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200">
                      {resource.subject}
                    </span>
                    <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                      {categories.find(cat => cat.id === resource.category)?.name}
                    </span>
                  </div>
                  
                  <div className="mt-6">
                    <a
                      href={resource.downloadUrl}
                      className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:bg-primary-700 dark:hover:bg-primary-600"
                    >
                      <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      View/Download
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No resources found</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Try adjusting your search or filter to find what you're looking for.</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}