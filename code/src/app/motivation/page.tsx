'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layout/DashboardLayout';
import dynamic from 'next/dynamic';

// Import I18nClientInit with SSR disabled
const I18nClientInit = dynamic(() => import('@/components/layout/I18nClientInit'), { ssr: false });

// Array of motivational quotes
const quotes = [
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
  },
  {
    text: "Education is not merely the accumulation of degrees or certificates, but the awakening of critical thinking and the courage to question and build a better society.",
    author: "Prof. Agha Ashraf Ali"
  },
  {
    text: "The pursuit of knowledge is the noblest endeavor a human can undertake. True education strengthens faith and enlightens the mind.",
    author: "Allama Anwar Shah Kashmiri"
  },
  {
    text: "A society that invests in education invests in its future. Every educated mind is a pillar to progress and peace.",
    author: "Dr. R.K. Kaw"
  },
  {
    text: "Teachers are the architects of tomorrow. Through education, we can empower the youth to overcome challenges and create opportunities.",
    author: "Sahil Sharifdin Bhat"
  },
  {
    text: "In the valleys of Kashmir, where resilience flows through every heart, education lights the path from adversity to achievement. It is the key to unlock the potential within every child, young or old, to shape a nation that thrives in knowledge, peace, and harmony.",
    author: "Inspirational message from Kashmiri educationists"
  },
  {
    text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    text: "Education is the most powerful weapon which you can use to change the world.",
    author: "Nelson Mandela"
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Your time is limited, don't waste it living someone else's life.",
    author: "Steve Jobs"
  },
  {
    text: "The best way to predict the future is to create it.",
    author: "Abraham Lincoln"
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius"
  },
  {
    text: "The mind is everything. What you think you become.",
    author: "Buddha"
  },
  {
    text: "Education is not the filling of a pail, but the lighting of a fire.",
    author: "W.B. Yeats"
  }
];

// Array of success stories
const successStories = [
  {
    name: "Dr. Shakeel Ahmed",
    image: "/images/shakeel.jpg",
    details: [
      "Originally from a small village in Nowshera, Rajouri district, Jammu & Kashmir.",
      "Completed BSc from Government PG College Rajouri.",
      "MSc & PhD in Chemistry from Jamia Millia Islamia, New Delhi.",
      "Assistant Professor of Chemistry, Government of J&K.",
      "Research expertise: green materials and bionanocomposites.",
      "Listed among top 2% of scientists globally by Stanford University (2022)."
    ],
    links: [
      { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Shakeel_Ahmed_(scientist)" },
      { label: "Kashmir Life Article", url: "https://kashmirlife.net/3-jk-researchers-figure-in-stanford-universitys-top-2-scientists-list-278580/" }
    ]
  },
  {
    name: "Dr. Shahid Iqbal Choudhary (IAS)",
    image: "/images/shahid.jpg",
    details: [
      "Born in 1979 in Reasi district, Jammu & Kashmir.",
      "BVS (Veterinary Sciences) graduate before joining IAS (2009 batch).",
      "Deputy Commissioner in multiple districts, known for administrative reforms.",
      "Led Srinagar’s ‘Covid Call Centre & Management System’ – won Gold Award (2021).",
      "Recipient of several national awards in governance, women empowerment, and education."
    ],
    links: [
      { label: "Daily Excelsior News", url: "https://www.dailyexcelsior.com/jk-ias-officer-gets-national-award-for-it-based-covid-management-project/" },
      { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Shahid_Iqbal_Choudhary" }
    ]
  },
  {
    name: "Dr. Tirath Das Dogra",
    image: "/images/dogra.jpg",
    details: [
      "Born July 18, 1947, in Bari Brahmana, near Jammu, J&K.",
      "MBBS from Sardar Patel Medical College, Bikaner.",
      "MD in Forensic Medicine from AIIMS, New Delhi (1976).",
      "Director of AIIMS, New Delhi (2007–2012).",
      "Investigated high-profile cases: Indira Gandhi assassination, Lalit Maken murder, and others.",
      "Mentored generations of forensic medicine experts in India."
    ],
    links: [
      { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Tirath_Das_Dogra" }
    ]
  },
  {
    name: "Dr. Suriya Rehman",
    image: "/images/suriya.jpg",
    details: [
      "First female scientist from Kashmir in Elsevier’s list of top 2% global researchers.",
      "Recognized for groundbreaking contributions to chemistry and material sciences.",
      "Represents Kashmiri women in global scientific community."
    ],
    links: [
      { label: "Elsevier Top 2% List", url: "https://elsevier.digitalcommonsdata.com/" }
    ]
  },
  {
    name: "Shameema Dev Azad",
    image: "/images/shameema.jpg",
    details: [
      "Born May 25, 1955, in Srinagar, Jammu & Kashmir.",
      "Renowned Indian classical and ghazal singer.",
      "Married to Ghulam Nabi Azad (former CM of J&K).",
      "Awards: Padma Shri (2005), Kalpana Chawla Excellence Award (2007), Republic Day Award (2010).",
      "Her melodious voice made her a cultural icon of J&K."
    ],
    links: [
      { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Shameema_Dev_Azad" },
      { label: "Padma Awards Info", url: "https://padmaawards.gov.in/" }
    ]
  },
  {
    name: "Parveena Ahangar",
    image: "/images/parveena.jpg",
    details: [
      "Founder & Chairperson of Association of Parents of Disappeared Persons (APDP).",
      "Known as the ‘Iron Lady of Kashmir’.",
      "Advocates for justice for victims of enforced disappearances.",
      "Nobel Peace Prize nominee (2005).",
      "Awarded the Rafto Prize for Human Rights (2017)."
    ],
    links: [
      { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Parveena_Ahangar" },
      { label: "Rafto Foundation", url: "https://rafto.no/" }
    ]
  }
];

export default function MotivationPage() {
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [fadeIn, setFadeIn] = useState(true);
  const [favorites, setFavorites] = useState<typeof quotes>([]);

  // Function to get a random quote
  const getRandomQuote = () => {
    setFadeIn(false);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setCurrentQuote(quotes[randomIndex]);
      setFadeIn(true);
    }, 500);
  };

  // Function to save quote to favorites
  const saveToFavorites = () => {
    if (!favorites.some(q => q.text === currentQuote.text)) {
      setFavorites([...favorites, currentQuote]);
    }
  };

  // Set a random quote on initial load
  useEffect(() => {
    getRandomQuote();
  }, []);

  return (
    <>
      <I18nClientInit />
      <DashboardLayout>
        <div className="w-full max-w-5xl mx-auto p-6">
          {/* Quote Section */}
          <div className="flex flex-col items-center justify-center mb-12">
            <div className="w-full">
              <div className="mb-6">
                <h1 className="text-3xl font-semibold text-gray-900 dark:text-white text-center">
                  Quote of the Day
                </h1>
              </div>
              <div className="w-full">
                <div className="bg-white dark:bg-dark-800 overflow-hidden shadow-lg rounded-xl">
                  <div className="px-6 py-8 sm:p-8">
                    <motion.div
                      className="flex flex-col items-center justify-center text-center min-h-[200px]"
                      animate={{ opacity: fadeIn ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="text-2xl md:text-3xl font-medium text-gray-800 dark:text-gray-200 mb-6">
                        {currentQuote.text}
                      </div>
                      <div className="text-md md:text-lg text-gray-600 dark:text-gray-400 italic">
                        - {currentQuote.author}
                      </div>
                    </motion.div>
                    <div className="mt-8 flex justify-center space-x-4">
                      <button
                        onClick={getRandomQuote}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 dark:bg-teal-700 dark:hover:bg-teal-600 transition-colors duration-200"
                      >
                        Generate New Quote
                      </button>
                      <button
                        onClick={saveToFavorites}
                        className="inline-flex items-center px-4 py-2 border border-green-500 text-sm font-medium rounded-md shadow-sm text-green-600 bg-transparent hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:text-green-400 dark:border-green-400 dark:hover:bg-green-900/20 transition-colors duration-200"
                      >
                        Save to Favorites
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Stories Section */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
              Success Stories from Jammu & Kashmir
            </h2>
            <div className="grid gap-8">
              {successStories.map((story, idx) => (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row bg-white dark:bg-dark-800 shadow-lg rounded-xl overflow-hidden"
                >
                  <div className="md:w-1/3">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:w-2/3">
                    <h3 className="text-xl font-bold text-teal-700 dark:text-teal-400">
                      {story.name}
                    </h3>
                    <ul className="mt-3 list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                      {story.details.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                    {story.links && (
                      <div className="mt-4 flex flex-wrap gap-3">
                        {story.links.map((link, i) => (
                          <a
                            key={i}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-teal-600 dark:text-teal-400 hover:underline"
                          >
                            🔗 {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}
