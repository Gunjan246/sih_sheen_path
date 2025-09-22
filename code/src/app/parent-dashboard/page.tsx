'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ParentDashboard() {
  // State for active tab
  const [activeTab, setActiveTab] = useState<string>('Progress');

  // Mock data for student progress
  const studentProgress = {
    name: 'Ayesha',
    grade: '10th Grade',
    recentTests: [
      { name: 'Career Aptitude Test', score: 85, date: '2025-09-22' },
      { name: 'Subject Proficiency - Math', score: 92, date: '2025-09-10' },
      { name: 'Subject Proficiency - Science', score: 78, date: '2023-09-05' },
    ],
    strengths: ['Analytical Thinking', 'Problem Solving', 'Spatial Reasoning'],
    areasOfImprovement: ['Verbal Communication', 'Creative Writing'],
    recommendedStream: 'Science',
    recommendedCareers: ['Engineer', 'Data Scientist', 'Research Analyst'],
  };

  // Mock data for career insights
  const careerInsights = [
    {
      career: 'Engineer',
      matchScore: 92,
      keyFactors: ['Strong mathematical aptitude', 'Problem-solving skills', 'Interest in how things work'],
      outlookSummary: 'Excellent job prospects with 15% growth expected over the next decade.'
    },
    {
      career: 'Data Scientist',
      matchScore: 88,
      keyFactors: ['Strong analytical skills', 'Pattern recognition abilities', 'Interest in technology'],
      outlookSummary: 'High demand field with 22% projected growth and competitive salaries.'
    },
    {
      career: 'Research Analyst',
      matchScore: 85,
      keyFactors: ['Detail-oriented nature', 'Critical thinking skills', 'Investigative mindset'],
      outlookSummary: 'Steady growth with opportunities in various industries and research institutions.'
    },
  ];

  // Mock data for recent activities
  const recentActivities = [
    { type: 'quiz', name: 'Career Aptitude Test', date: '2023-11-15', status: 'Completed' },
    { type: 'resource', name: 'Engineering Career Path Guide', date: '2023-11-12', status: 'Downloaded' },
    { type: 'counseling', name: 'Career Guidance Session', date: '2023-11-08', status: 'Scheduled' },
    { type: 'assessment', name: 'Skills Assessment', date: '2023-11-05', status: 'Completed' },
  ];

  // Mock data for parental tools
  const parentalTools = [
    {
      name: 'Discussion Guide',
      description: 'Questions to help discuss career options with your child',
      icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z'
    },
    {
      name: 'Career Research Checklist',
      description: 'Help your child thoroughly research potential careers',
      icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
    },
    {
      name: 'College Planning Timeline',
      description: 'Key milestones for college preparation by grade level',
      icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
    },
    {
      name: 'Financial Aid Resources',
      description: 'Scholarships and financial planning resources',
      icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Parent Dashboard</h1>
          <p className="mt-2 text-gray-700 dark:text-gray-300">
            Track and support your child's educational journey with personalized insights and tools.
          </p>
        </div>

        {/* Student Overview Card */}
        <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700 mb-6">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-medium text-gray-900 dark:text-white">{studentProgress.name}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{studentProgress.grade}</p>
              </div>
              <div className="bg-primary-100 dark:bg-primary-900 rounded-full px-4 py-2">
                <p className="text-sm font-medium text-primary-800 dark:text-primary-200">
                  Recommended Stream: {studentProgress.recommendedStream}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {['Progress', 'Careers', 'Activities', 'Tools', 'Privacy'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab ? 'border-primary-500 text-primary-600 dark:text-primary-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-600'}`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Progress Tracking Section */}
        {activeTab === 'Progress' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Test Performance Card */}
            <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Test Performance
                </h3>
                <div className="space-y-4">
                  {studentProgress.recentTests.map((test, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{test.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{test.date}</p>
                      </div>
                      <div className="flex items-center">
                        <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mr-2">
                          <div 
                            className="bg-primary-600 h-2.5 rounded-full" 
                            style={{ width: `${test.score}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{test.score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Strengths & Areas of Improvement */}
            <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Strengths & Areas for Growth
                </h3>
                
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Strengths</h4>
                  <div className="flex flex-wrap gap-2">
                    {studentProgress.strengths.map((strength, idx) => (
                      <span 
                        key={idx} 
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                      >
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Areas for Growth</h4>
                  <div className="flex flex-wrap gap-2">
                    {studentProgress.areasOfImprovement.map((area, idx) => (
                      <span 
                        key={idx} 
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Career Insights Section */}
        {activeTab === 'Careers' && (
          <div className="space-y-6">
            {/* Recommended Careers */}
            <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4 flex items-center">
                  <svg className="w-5 h-5 mr-2 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Recommended Careers
                </h3>
                
                <div className="space-y-4">
                  {careerInsights.map((career, idx) => (
                    <div key={idx} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-md font-medium text-gray-900 dark:text-white">{career.career}</h4>
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mr-2">Match:</span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200">
                            {career.matchScore}%
                          </span>
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Key Factors</h5>
                        <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400">
                          {career.keyFactors.map((factor, i) => (
                            <li key={i}>{factor}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Career Outlook</h5>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{career.outlookSummary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Updates Section */}
        {activeTab === 'Activities' && (
          <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Recent Activities
              </h3>
              
              <div className="flow-root">
                <ul className="-mb-8">
                  {recentActivities.map((activity, idx) => (
                    <li key={idx}>
                      <div className="relative pb-8">
                        {idx !== recentActivities.length - 1 && (
                          <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200 dark:bg-gray-700" aria-hidden="true"></span>
                        )}
                        <div className="relative flex space-x-3">
                          <div>
                            <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white dark:ring-dark-card ${
                              activity.type === 'quiz' ? 'bg-blue-500' :
                              activity.type === 'resource' ? 'bg-green-500' :
                              activity.type === 'counseling' ? 'bg-purple-500' : 'bg-yellow-500'
                            }`}>
                              {activity.type === 'quiz' ? (
                                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              ) : activity.type === 'resource' ? (
                                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              ) : activity.type === 'counseling' ? (
                                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                </svg>
                              ) : (
                                <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                              )}
                            </span>
                          </div>
                          <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                            <div>
                              <p className="text-sm text-gray-900 dark:text-white">{activity.name}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{activity.date}</p>
                            </div>
                            <div className="text-right text-sm whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                activity.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                activity.status === 'Downloaded' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                                'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                              }`}>
                                {activity.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Parental Tools Section */}
        {activeTab === 'Tools' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {parentalTools.map((tool, idx) => (
              <div key={idx} className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-primary-100 dark:bg-primary-900 rounded-md p-3">
                      <svg className="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tool.icon} />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white">{tool.name}</h3>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{tool.description}</p>
                      <div className="mt-3">
                        <Link
                          href="#"
                          className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                        >
                          Access Tool
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Data Privacy Section */}
        {activeTab === 'Privacy' && (
          <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0 bg-primary-100 dark:bg-primary-900 rounded-full p-2">
                  <svg className="h-6 w-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="ml-3 text-lg font-medium text-gray-900 dark:text-white">Data Privacy & Security</h3>
              </div>
              
              <div className="prose dark:prose-dark max-w-none">
                <p className="text-gray-700 dark:text-gray-300">
                  We take the privacy and security of your child's data seriously. All information collected is:
                </p>
                
                <ul className="mt-4 space-y-3">
                  <li className="flex items-start">
                    <svg className="flex-shrink-0 h-5 w-5 text-green-500 dark:text-green-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-2 text-gray-700 dark:text-gray-300">
                      <strong>Encrypted</strong> - All data is encrypted both in transit and at rest using industry-standard encryption protocols.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <svg className="flex-shrink-0 h-5 w-5 text-green-500 dark:text-green-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-2 text-gray-700 dark:text-gray-300">
                      <strong>Private</strong> - Only you and your child have access to the assessment results and recommendations.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <svg className="flex-shrink-0 h-5 w-5 text-green-500 dark:text-green-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-2 text-gray-700 dark:text-gray-300">
                      <strong>Never Sold</strong> - We never sell personal information to third parties for marketing or advertising purposes.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <svg className="flex-shrink-0 h-5 w-5 text-green-500 dark:text-green-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="ml-2 text-gray-700 dark:text-gray-300">
                      <strong>Compliant</strong> - Our platform complies with all relevant educational data privacy laws and regulations.
                    </span>
                  </li>
                </ul>
                
                <div className="mt-6">
                  <Link
                    href="#"
                    className="text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
                  >
                    View our complete Privacy Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}