'use client';

// Removed i18n for now to fix build errors
// import { useTranslation } from 'react-i18next';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  // Removed i18n for now to fix build errors
  // const { t } = useTranslation('common');
  
  // State for expanded career cards
  const [expandedCareer, setExpandedCareer] = useState<string | null>(null);
  // State for active tab in study materials
  const [activeTab, setActiveTab] = useState<string>('Science');

  // Mock data for stream recommendation
  const streamRecommendation = {
    name: 'Science',
    score: 85,
    description: 'Based on your interests in mathematics, problem-solving, and analytical thinking, the Science stream is recommended for you.',
    careers: ['Data Scientist', 'Software Engineer', 'Mechanical Engineer', 'Architect'],
  };
  
  // Career details data
  const careerDetails = {
    'Data Scientist': {
      studyMaterials: [
        { name: 'JEE Preparation Guide', type: 'PDF' },
        { name: 'Machine Learning Basics', type: 'Video' },
        { name: 'AI Ethics Practice Test', type: 'Quiz' }
      ],
      researchLinks: [
        { name: 'Recent Advances in Telemedicine', source: 'PubMed' },
        { name: 'COVID-19 Treatment Protocols', source: 'WHO' }
      ],
      roadmap: [
        '10+2 with PCM',
        'JEE Entrance Exam',
        'B-TECH (4 years)',
        'Internship (1 year)',
        'MTECH , BTECH Specialization (Optional)'
      ],
      skills: ['Critical thinking', 'Empathy', 'Communication', 'Attention to detail'],
      trending: ['Telemedicine', 'AI in diagnostics', 'Robotic surgery']
    },
    'Software Engineer':{
      studyMaterials: [
        { name: 'JEE Main & Advanced Guide', type: 'PDF' },
        { name: 'Engineering Mathematics', type: 'Video' },
        { name: 'Physics Problem Solving', type: 'Quiz' }
      ],
      researchLinks: [
        { name: 'Sustainable Engineering Practices', source: 'IEEE' },
        { name: 'Machine Learning Applications', source: 'Google Scholar' }
      ],
      roadmap: [
        '10+2 with PCM',
        'JEE/State Engineering Entrance',
        'B.Tech/B.E (4 years)',
        'M.Tech/MS (Optional)',
        'Industry Experience/PhD'
      ],
      skills: ['Problem solving', 'Analytical thinking', 'Technical design', 'Mathematics'],
      trending: ['Renewable energy', 'IoT', 'Quantum computing']
    },
    'Mechanical Engineer': {
      studyMaterials: [
        { name: 'Research Methodology Guide', type: 'PDF' },
        { name: 'Laboratory Techniques', type: 'Video' },
        { name: 'Scientific Theory Test', type: 'Quiz' }
      ],
      researchLinks: [
        { name: 'Climate Change Research', source: 'Nature' },
        { name: 'Genomics Breakthroughs', source: 'Science Direct' }
      ],
      roadmap: [
        '10+2 with Science',
        'B.Sc in relevant field',
        'M.Sc specialization',
        'PhD research',
        'Post-doctoral research'
      ],
      skills: ['Research methodology', 'Data analysis', 'Critical thinking', 'Scientific writing'],
      trending: ['CRISPR gene editing', 'Quantum physics', 'Sustainable materials']
    },
    'Architect': {
      studyMaterials: [
        { name: 'Pharmacology Basics', type: 'PDF' },
        { name: 'Drug Interactions Tutorial', type: 'Video' },
        { name: 'Pharmaceutical Calculations', type: 'Quiz' }
      ],
      researchLinks: [
        { name: 'Novel Drug Delivery Systems', source: 'PubMed' },
        { name: 'Herbal Medicine Research', source: 'Google Scholar' }
      ],
      roadmap: [
        '10+2 with PCB',
        'B.Pharm (4 years)',
        'M.Pharm specialization',
        'Pharmacy Council Registration',
        'Hospital/Clinical/Research roles'
      ],
      skills: ['Attention to detail', 'Chemistry knowledge', 'Patient counseling', 'Regulatory awareness'],
      trending: ['Personalized medicine', 'Biopharmaceuticals', 'AI in drug discovery']
    }
  };

  // Mock data for upcoming events
  const upcomingEvents = [
    {
      id: 1,
      title: 'Engineering Entrance Exam',
      date: '2023-12-10',
      type: 'exam',
      resources: [
        { name: 'Previous Year Papers', type: 'PDF' },
        { name: 'Exam Pattern Guide', type: 'PDF' },
        { name: 'Mock Test Series', type: 'Quiz' }
      ],
      registered: false
    },
    {
      id: 2,
      title: 'Medical College Admissions',
      date: '2023-11-15',
      type: 'admission',
      resources: [
        { name: 'Admission Guidelines', type: 'PDF' },
        { name: 'College Comparison Chart', type: 'PDF' }
      ],
      registered: false
    },
    {
      id: 3,
      title: 'Scholarship Application Deadline',
      date: '2023-12-01',
      type: 'scholarship',
      resources: [
        { name: 'Eligibility Criteria', type: 'PDF' },
        { name: 'Application Form Guide', type: 'Video' }
      ],
      registered: false
    },
  ];
  
  // Study materials data
  const studyMaterials = {
    Math: [
      { name: 'Calculus Fundamentals', type: 'PDF', link: '#' },
      { name: 'Algebra Masterclass', type: 'Video', link: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
      { name: 'Trigonometry Practice', type: 'Quiz', link: '#' }
    ],
    Science: [
      { name: 'Physics Formulas Handbook', type: 'PDF', link: '#' },
      { name: 'Chemistry Lab Experiments', type: 'Video', link: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
      { name: 'Biology Diagrams Collection', type: 'PDF', link: '#' },
      { name: 'Science Quiz', type: 'Quiz', link: '#' }
    ],
    Arts: [
      { name: 'History Timeline Charts', type: 'PDF', link: '#' },
      { name: 'Literature Analysis Guide', type: 'PDF', link: '#' },
      { name: 'Art History Tutorial', type: 'Video', link: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }
    ],
    Commerce: [
      { name: 'Accounting Basics', type: 'PDF', link: '#' },
      { name: 'Business Studies Notes', type: 'PDF', link: '#' },
      { name: 'Economics Concepts', type: 'Video', link: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
      { name: 'Finance Quiz', type: 'Quiz', link: '#' }
    ],
    Technical: [
      { name: 'Programming Fundamentals', type: 'PDF', link: '#' },
      { name: 'Web Development Tutorial', type: 'Video', link: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
      { name: 'Database Design Guide', type: 'PDF', link: '#' },
      { name: 'Coding Challenge', type: 'Quiz', link: '#' }
    ]
  };
  
  // Research papers data
  const researchPapers = [
    {
      id: 1,
      title: 'Advances in Quantum Computing and Its Applications in Modern Science',
      source: 'IEEE',
      url: '#',
      date: '2023-10-15'
    },
    {
      id: 2,
      title: 'Climate Change Impact on Biodiversity: A Systematic Review',
      source: 'Nature',
      url: '#',
      date: '2023-09-22'
    },
    {
      id: 3,
      title: 'CRISPR-Cas9: Revolutionary Gene Editing Technology',
      source: 'Science Direct',
      url: '#',
      date: '2023-11-05'
    },
    {
      id: 4,
      title: 'Artificial Intelligence in Healthcare: Current Applications and Future Prospects',
      source: 'Google Scholar',
      url: '#',
      date: '2023-10-30'
    },
    {
      id: 5,
      title: 'Sustainable Energy Solutions for Developing Countries',
      source: 'Research Gate',
      url: '#',
      date: '2023-08-17'
    }
  ];
  
  // State for event registration
  const [registeredEvents, setRegisteredEvents] = useState<number[]>([]);
  
  // Toggle event registration
  const toggleEventRegistration = (eventId: number) => {
    if (registeredEvents.includes(eventId)) {
      setRegisteredEvents(registeredEvents.filter(id => id !== eventId));
    } else {
      setRegisteredEvents([...registeredEvents, eventId]);
    }
  };
  
  // State for showing event resources
  const [showResourcesForEvent, setShowResourcesForEvent] = useState<number | null>(null);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Welcome, Ayesha!
            </h1>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-400">
                    Here's your personalized education and career guidance.
                </p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <Link href="/quiz" className="btn btn-primary">
              Take Quiz
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Stream Recommendation Card */}
          <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700 lg:col-span-2">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                Stream Recommendation
              </h2>
              <div className="mt-4 flex items-center">
                <div className="flex-shrink-0 h-16 w-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-600 dark:text-primary-300">
                    {streamRecommendation.name}
                  </span>
                </div>
                <div className="ml-5">
                  <div className="text-xl font-medium text-gray-900 dark:text-white">
                    {streamRecommendation.name} ({streamRecommendation.score}%)
                  </div>
                  <div className="text-sm text-gray-700 dark:text-gray-400">
                    {streamRecommendation.description}
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="text-md font-medium text-gray-900 dark:text-white">
                  Career Recommendation
                </h3>
                <div className="mt-2 space-y-4">
                  {streamRecommendation.careers.map((career) => (
                    <div key={career} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                      <button
                        onClick={() => setExpandedCareer(expandedCareer === career ? null : career)}
                        className="w-full flex justify-between items-center px-4 py-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-150 ease-in-out"
                      >
                        <span className="font-medium text-gray-900 dark:text-white">{career}</span>
                        <svg
                          className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${expandedCareer === career ? 'transform rotate-180' : ''}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      
                      {expandedCareer === career && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="px-4 py-3 bg-white dark:bg-dark-card border-t border-gray-200 dark:border-gray-700"
                        >
                          {/* Study Materials */}
                          <div className="mb-4">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                              </svg>
                              Recommended Study Materials
                            </h4>
                            <div className="space-y-2">
                              {careerDetails[career as keyof typeof careerDetails].studyMaterials.map((material, idx) => (
                                <div key={idx} className="flex items-center justify-between">
                                  <a 
                                    href="#" 
                                    onClick={(e) => {
                                      e.preventDefault();
                                      alert(`This is a demo link for ${material.name}. In a real application, this would open the study material.`);
                                    }}
                                    className="text-sm text-gray-800 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                                  >
                                    {material.name}
                                  </a>
                                  <span className={`text-xs px-2 py-1 rounded ${material.type === 'PDF' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : material.type === 'Video' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                                    {material.type}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Research Links */}
                          <div className="mb-4">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                              </svg>
                              Research Links
                            </h4>
                            <div className="space-y-2">
                              {careerDetails[career as keyof typeof careerDetails].researchLinks.map((link, idx) => (
                                <div key={idx} className="flex items-center justify-between">
                                  <a 
                                    href="#" 
                                    onClick={(e) => {
                                      e.preventDefault();
                                      alert(`This is a demo link for ${link.name}. In a real application, this would open the research paper.`);
                                    }}
                                    className="text-sm text-gray-800 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
                                  >
                                    {link.name}
                                  </a>
                                  <span className="text-xs px-2 py-1 rounded bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                                    {link.source}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          {/* Roadmap */}
                          <div className="mb-4">
                            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                              <svg className="w-4 h-4 mr-1 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                              </svg>
                              Career Roadmap
                            </h4>
                            <ol className="list-decimal list-inside space-y-1 pl-1">
                              {careerDetails[career as keyof typeof careerDetails].roadmap.map((step, idx) => (
                                <li key={idx} className="text-sm text-gray-800 dark:text-gray-300">{step}</li>
                              ))}
                            </ol>
                          </div>
                          
                          {/* Skills & Trending */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                                <svg className="w-4 h-4 mr-1 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                                </svg>
                                Skills Required
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {careerDetails[career as keyof typeof careerDetails].skills.map((skill, idx) => (
                                  <span key={idx} className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                                <svg className="w-4 h-4 mr-1 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                                </svg>
                                Trending Technologies
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {careerDetails[career as keyof typeof careerDetails].trending.map((tech, idx) => (
                                  <span className="text-xs px-2 py-1 rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/quiz"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  Retake Quiz
                </Link>
              </div>
            </div>
          </div>

          {/* Upcoming Events Card */}
          <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                  Upcoming Events
                </h2>
                <Link
                  href="/notifications"
                  className="text-sm font-medium text-teal-600 hover:text-teal-500 dark:text-teal-400 dark:hover:text-teal-300"
                >
                  View All
                </Link>
              </div>
              <div className="mt-6 flow-root">
                <ul className="-my-5 divide-y divide-gray-200 dark:divide-gray-700">
                  {upcomingEvents.map((event) => (
                    <li key={event.id} className="py-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <span className={`inline-flex items-center justify-center h-10 w-10 rounded-md ${event.type === 'exam' ? 'bg-yellow-100 dark:bg-yellow-900' : event.type === 'admission' ? 'bg-green-100 dark:bg-green-900' : 'bg-blue-100 dark:bg-blue-900'}`}>
                            {event.type === 'exam' ? (
                              <svg className="h-6 w-6 text-yellow-600 dark:text-yellow-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                              </svg>
                            ) : event.type === 'admission' ? (
                              <svg className="h-6 w-6 text-green-600 dark:text-green-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                              </svg>
                            ) : (
                              <svg className="h-6 w-6 text-blue-600 dark:text-blue-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            )}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {event.title}
                          </p>
                          <p className="text-sm text-gray-700 dark:text-gray-400 truncate">
                            {event.date}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => setShowResourcesForEvent(showResourcesForEvent === event.id ? null : event.id)}
                            type="button"
                            className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-teal-700 bg-teal-100 hover:bg-teal-200 dark:text-teal-200 dark:bg-teal-900 dark:hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                          >
                            {showResourcesForEvent === event.id ? 'Hide' : 'View'}
                          </button>
                          <button
                            onClick={() => toggleEventRegistration(event.id)}
                            type="button"
                            className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded ${registeredEvents.includes(event.id) ? 'text-red-700 bg-red-100 hover:bg-red-200 dark:text-red-200 dark:bg-red-900 dark:hover:bg-red-800' : 'text-primary-700 bg-primary-100 hover:bg-primary-200 dark:text-primary-200 dark:bg-primary-900 dark:hover:bg-primary-800'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500`}
                          >
                            {registeredEvents.includes(event.id) ? 'Unregister' : 'Register'}
                          </button>
                        </div>
                      </div>
                      
                      {/* Event Resources */}
                      {showResourcesForEvent === event.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-3 pl-14 space-y-2"
                        >
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Related Resources:</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {event.resources.map((resource, idx) => (
                              <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                                <span className="text-sm text-gray-600 dark:text-gray-300">{resource.name}</span>
                                <span className={`text-xs px-2 py-1 rounded ${resource.type === 'PDF' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : resource.type === 'Video' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                                  {resource.type}
                                </span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* College Directory Preview */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white">
              Nearby Government Colleges
            </h2>
            <Link
              href="/colleges"
              className="text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300"
            >
              View All
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* College Card 1 */}
            <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-primary-500 rounded-md p-3">
                    <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="ml-5">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Government Degree College, Jammu</h3>
                    <p className="text-sm text-gray-700 dark:text-gray-400">Jammu City, 5km away</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm text-gray-700 dark:text-gray-400">
                    <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Science, Arts, Commerce
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-700 dark:text-gray-400">
                    <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Admissions open until Dec 15
                  </div>
                </div>
                <div className="mt-5">
                  <Link
                    href="/colleges/1"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>

            {/* College Card 2 */}
            <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-primary-500 rounded-md p-3">
                    <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="ml-5">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Government Women's College</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Gandhi Nagar, 8km away</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Science, Arts
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Admissions open until Nov 30
                  </div>
                </div>
                <div className="mt-5">
                  <Link
                    href="/colleges/2"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>

            {/* College Card 3 */}
            <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-primary-500 rounded-md p-3">
                    <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="ml-5">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">Government Polytechnic College</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Jammu South, 12km away</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Vocational, Technical
                  </div>
                  <div className="mt-2 flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Admissions open until Jan 15
                  </div>
                </div>
                <div className="mt-5">
                  <Link
                    href="/colleges/3"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Study Materials Section */}
        <div className="mt-8">
          <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Study Materials
              </h2>
              
              {/* Subject Tabs */}
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="-mb-px flex space-x-4 overflow-x-auto" aria-label="Tabs">
                  {Object.keys(studyMaterials).map((subject) => (
                    <button
                      key={subject}
                      onClick={() => setActiveTab(subject)}
                      className={`whitespace-nowrap py-2 px-3 border-b-2 font-medium text-sm ${activeTab === subject ? 'border-primary-500 text-primary-600 dark:text-primary-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-600'}`}
                    >
                      {subject}
                    </button>
                  ))}
                </nav>
              </div>
              
              {/* Study Materials Content */}
              <div className="mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {studyMaterials[activeTab as keyof typeof studyMaterials].map((material, idx) => (
                    <div key={idx} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-sm font-medium text-gray-900 dark:text-white">{material.name}</h3>
                          <span className={`text-xs px-2 py-1 rounded ${material.type === 'PDF' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' : material.type === 'Video' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'}`}>
                            {material.type}
                          </span>
                        </div>
                        
                        {material.type === 'Video' && (
                          <div className="aspect-w-16 aspect-h-9 mt-2 bg-gray-100 dark:bg-gray-800 rounded overflow-hidden">
                            <iframe 
                              src={material.link} 
                              title={material.name}
                              className="w-full h-full" 
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                              allowFullScreen
                              loading="lazy"
                              referrerPolicy="strict-origin-when-cross-origin"
                            ></iframe>
                          </div>
                        )}
                        
                        <div className="mt-3 flex justify-end">
                          <a
                            href={material.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              if (material.link === '#') {
                                e.preventDefault();
                                alert('This is a demo link. In a real application, this would download or open the material.');
                              }
                            }}
                            className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-primary-700 bg-primary-100 hover:bg-primary-200 dark:text-primary-200 dark:bg-primary-900 dark:hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                          >
                            {material.type === 'PDF' ? 'Download' : material.type === 'Video' ? 'Watch Full' : 'Start Quiz'}
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Research Papers Section */}
        <div className="mt-8">
          <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                  Research Insights
                </h2>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Related to Science Stream
                </span>
              </div>
              
              {/* Research Papers Carousel */}
              <div className="relative">
                <div className="overflow-x-auto pb-4 hide-scrollbar">
                  <div className="inline-flex space-x-4 min-w-full">
                    {researchPapers.map((paper) => (
                      <div 
                        key={paper.id} 
                        className="w-full sm:w-80 flex-shrink-0 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
                      >
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium px-2 py-1 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 rounded">
                              {paper.source}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {paper.date}
                            </span>
                          </div>
                          <h3 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2 mb-3">
                            {paper.title}
                          </h3>
                          <div className="flex justify-end">
                            <Link
                              href={paper.url}
                              className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-primary-700 bg-primary-100 hover:bg-primary-200 dark:text-primary-200 dark:bg-primary-900 dark:hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                            >
                              Read More
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Progress Tracker */}
        <div className="mt-8 mb-8">
          <div className="bg-white dark:bg-dark-card overflow-hidden shadow-card dark:shadow-dark-card rounded-lg border border-transparent dark:border-dark-700">
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Your Progress
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Quiz Completed</h3>
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      1
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div className="bg-green-600 h-2.5 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Resources Explored</h3>
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      3
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Colleges Saved</h3>
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                      2
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Events Registered</h3>
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                      {registeredEvents.length}
                    </span>
                  </div>
                  <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <div className="bg-yellow-600 h-2.5 rounded-full" style={{ width: `${(registeredEvents.length / upcomingEvents.length) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}