'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { motion } from 'framer-motion';

// Type definitions for Web Speech API
type SpeechSynthesisUtteranceEvent = Event;

interface SpeechSynthesisEventMap {
  'voiceschanged': Event;
}

// We'll use the global types instead of redefining them

// Types for better TypeScript support
interface CareerAttributes {
  interests: Record<string, number>;
  skills: Record<string, number>;
  environment: Record<string, number>;
  motivation: Record<string, number>;
  location: Record<string, number>;
  academic_strengths: Record<string, number>;
  work_style: Record<string, number>;
}

interface CareerProfile {
  stream: string;
  description: string;
  jk_context: string;
  attributes: CareerAttributes;
}

interface CareerMatch {
  name: string;
  category: string;
  description: string;
  jk_context: string;
  similarity: number;
  isStreamMatch: boolean;
}

// Comprehensive career database from HTML version
const careerProfiles: Record<string, CareerProfile> = {
  "Doctor": {
    stream: "Medical",
    description: "Diagnose and treat illnesses, injuries, and health conditions. Work directly with patients to improve their health and wellbeing through medical expertise and compassionate care.",
    jk_context: "High demand in J&K's healthcare sector. AIIMS Jammu and GMCs provide excellent local training opportunities. Government jobs available in CHCs and District Hospitals.",
    attributes: {
      interests: { helping_people: 1.0, solving_puzzles: 0.8, reading: 0.7 },
      skills: { analytical_thinking: 0.9, communication: 0.8, problem_solving: 1.0 },
      environment: { helping_others: 1.0, fast_paced: 0.7, collaborative_team: 0.6 },
      motivation: { positive_impact: 1.0, helping_communities: 0.9, stability: 0.7 },
      location: { stay_jk: 0.8, india_flexible: 0.7, family_close: 0.6 },
      academic_strengths: { science: 1.0, mathematics: 0.6 },
      work_style: { mixed: 0.8, theoretical: 0.6, technical: 0.7 }
    }
  },
  "Software Developer": {
    stream: "NonMedical",
    description: "Create software applications, websites, and systems. Use programming languages to build technological solutions that improve people's lives.",
    jk_context: "Growing IT industry in Jammu and Srinagar. Software Technology Park provides infrastructure. Many remote work opportunities available.",
    attributes: {
      interests: { programming: 1.0, solving_puzzles: 0.9, reading: 0.6 },
      skills: { technical_skills: 1.0, analytical_thinking: 0.9, problem_solving: 0.9 },
      environment: { independent_work: 0.8, office_environment: 0.7, creative_spaces: 0.6 },
      motivation: { innovation: 1.0, solving_problems: 0.9, financial_security: 0.7 },
      location: { remote_friendly: 1.0, india_flexible: 0.8, international: 0.7 },
      academic_strengths: { computer_science: 1.0, mathematics: 0.9, science: 0.6 },
      work_style: { theoretical: 0.7, mixed: 0.8, technical: 0.9 }
    }
  },
  "Mechanical Engineer": {
    stream: "NonMedical",
    description: "Design, develop, and test mechanical devices and systems. Work with machinery, engines, and mechanical systems to create innovative solutions.",
    jk_context: "Opportunities in hydroelectric projects and manufacturing. NIT Srinagar offers excellent engineering education. Defense sector employment options.",
    attributes: {
      interests: { solving_puzzles: 0.9, programming: 0.6, business: 0.5 },
      skills: { technical_skills: 1.0, problem_solving: 0.9, analytical_thinking: 0.8 },
      environment: { office_environment: 0.6, collaborative_team: 0.7, independent_work: 0.6 },
      motivation: { solving_problems: 0.9, innovation: 0.8, financial_security: 0.7 },
      location: { stay_jk: 0.7, india_flexible: 0.8, international: 0.6 },
      academic_strengths: { mathematics: 1.0, science: 0.9, computer_science: 0.6 },
      work_style: { mixed: 0.9, hands_on: 0.8, technical: 1.0 }
    }
  },
  "Data Scientist": {
    stream: "NonMedical",
    description: "Analyze large datasets to extract meaningful insights and patterns. Use statistical methods and machine learning to solve complex business problems.",
    jk_context: "Emerging field with IT sector growth in J&K. Remote work opportunities. Government digitization projects creating new jobs.",
    attributes: {
      interests: { solving_puzzles: 1.0, programming: 0.9, reading: 0.8 },
      skills: { analytical_thinking: 1.0, mathematical_ability: 1.0, technical_skills: 0.9 },
      environment: { independent_work: 0.8, research_oriented: 0.9, office_environment: 0.7 },
      motivation: { solving_problems: 1.0, innovation: 0.8, recognition: 0.6 },
      location: { remote_friendly: 0.9, international: 0.8, india_flexible: 0.8 },
      academic_strengths: { mathematics: 1.0, computer_science: 0.9, science: 0.7 },
      work_style: { theoretical: 0.9, mixed: 0.7, technical: 0.8 }
    }
  },
  "Chartered Accountant": {
    stream: "Commerce",
    description: "Provide financial expertise, auditing, and accounting services. Help businesses manage their finances and comply with regulations.",
    jk_context: "Growing demand with business expansion in J&K. CA firms established in major cities. Government audit department opportunities.",
    attributes: {
      interests: { business: 1.0, solving_puzzles: 0.7, reading: 0.6 },
      skills: { analytical_thinking: 0.9, mathematical_ability: 0.8, communication: 0.6 },
      environment: { office_environment: 0.8, independent_work: 0.7, collaborative_team: 0.6 },
      motivation: { financial_security: 0.9, stability: 0.8, recognition: 0.6 },
      location: { stay_jk: 0.7, india_flexible: 0.8, family_close: 0.7 },
      academic_strengths: { mathematics: 0.9, economics: 1.0 },
      work_style: { theoretical: 0.7, mixed: 0.8, hands_on: 0.5 }
    }
  },
  "Investment Banker": {
    stream: "Commerce",
    description: "Help companies raise capital through public offerings and private placements. Provide financial advisory services for mergers and acquisitions.",
    jk_context: "Emerging field with economic development. Opportunities in regional banks and financial institutions.",
    attributes: {
      interests: { business: 1.0, solving_puzzles: 0.6, debates: 0.7 },
      skills: { analytical_thinking: 0.8, communication: 0.9, leadership: 0.7 },
      environment: { fast_paced: 0.9, office_environment: 0.8, collaborative_team: 0.7 },
      motivation: { financial_security: 1.0, recognition: 0.8, innovation: 0.6 },
      location: { international: 0.8, india_flexible: 0.9, remote_friendly: 0.6 },
      academic_strengths: { economics: 1.0, mathematics: 0.8 },
      work_style: { mixed: 0.8, theoretical: 0.7, hands_on: 0.5 }
    }
  },
  "Lawyer": {
    stream: "Arts",
    description: "Practice law in areas like human rights, family law, or criminal defense. Use communication skills and analytical thinking to advocate for clients.",
    jk_context: "Strong legal education tradition at University of Kashmir. High Court and district court practice opportunities. Legal aid services need.",
    attributes: {
      interests: { debates: 1.0, reading: 0.9, helping_people: 0.7 },
      skills: { communication: 1.0, analytical_thinking: 0.9, leadership: 0.7 },
      environment: { independent_work: 0.7, office_environment: 0.6, helping_others: 0.6 },
      motivation: { positive_impact: 0.8, recognition: 0.7, financial_security: 0.7 },
      location: { stay_jk: 0.8, india_flexible: 0.7, family_close: 0.6 },
      academic_strengths: { languages: 1.0, social_studies: 0.9 },
      work_style: { theoretical: 0.8, mixed: 0.9, hands_on: 0.4 }
    }
  },
  "Journalist": {
    stream: "Arts",
    description: "Report news and create content for various media outlets. Research stories, conduct interviews, and communicate important information to the public.",
    jk_context: "Local media houses like Kashmir Times, Daily Excelsior. Growing digital media presence. Tourism journalism opportunities.",
    attributes: {
      interests: { creative_writing: 1.0, debates: 0.8, helping_people: 0.6 },
      skills: { communication: 1.0, creativity: 0.8, languages: 0.7 },
      environment: { fast_paced: 0.8, independent_work: 0.7, creative_spaces: 0.8 },
      motivation: { positive_impact: 0.8, recognition: 0.7, creative_expression: 0.9 },
      location: { stay_jk: 0.6, india_flexible: 0.8, remote_friendly: 0.7 },
      academic_strengths: { languages: 1.0, social_studies: 0.8, arts: 0.7 },
      work_style: { mixed: 0.8, hands_on: 0.7, field_work: 0.6 }
    }
  },
  "Psychologist": {
    stream: "Medical",
    description: "Study human behavior and mental processes. Provide therapy and counseling to help people overcome mental health challenges and improve their quality of life.",
    jk_context: "Important for J&K's mental health initiatives. Opportunities in schools, hospitals, and rehabilitation centers. Growing awareness of psychological services.",
    attributes: {
      interests: { helping_people: 1.0, reading: 0.8, solving_puzzles: 0.6 },
      skills: { communication: 0.9, analytical_thinking: 0.7, teamwork: 0.6 },
      environment: { helping_others: 1.0, independent_work: 0.6, office_environment: 0.7 },
      motivation: { positive_impact: 1.0, helping_communities: 0.9, stability: 0.6 },
      location: { stay_jk: 0.7, family_close: 0.8, india_flexible: 0.6 },
      academic_strengths: { science: 0.8, social_studies: 0.7, languages: 0.6 },
      work_style: { mixed: 0.8, theoretical: 0.7, hands_on: 0.5 }
    }
  },
  "Entrepreneur": {
    stream: "Commerce",
    description: "Start and manage businesses in various commercial sectors. Identify market opportunities and build successful enterprises.",
    jk_context: "Government schemes like PMEGP and JKEDI provide support. Focus on tourism, handicrafts, and agriculture-based businesses.",
    attributes: {
      interests: { business: 1.0, solving_puzzles: 0.7, programming: 0.5 },
      skills: { leadership: 1.0, communication: 0.8, creativity: 0.7 },
      environment: { independent_work: 0.8, fast_paced: 0.9, creative_spaces: 0.7 },
      motivation: { innovation: 0.9, financial_security: 0.8, recognition: 0.7 },
      location: { stay_jk: 0.8, india_flexible: 0.7, remote_friendly: 0.6 },
      academic_strengths: { economics: 0.8, mathematics: 0.6, social_studies: 0.5 },
      work_style: { mixed: 0.9, hands_on: 0.8, theoretical: 0.5 }
    }
  },
  "Graphic Designer": {
    stream: "Arts",
    description: "Create visual content for print and digital media. Combine artistic skills with technology to communicate messages effectively.",
    jk_context: "Growing advertising and digital marketing sector. Tourism industry needs creative professionals. Handicraft design modernization opportunities.",
    attributes: {
      interests: { creative_writing: 0.7, photography: 1.0, music: 0.6 },
      skills: { creativity: 1.0, artistic_skills: 1.0, technical_skills: 0.6 },
      environment: { creative_spaces: 1.0, independent_work: 0.8, office_environment: 0.6 },
      motivation: { creative_expression: 1.0, recognition: 0.6, financial_security: 0.5 },
      location: { remote_friendly: 0.8, india_flexible: 0.7, stay_jk: 0.6 },
      academic_strengths: { arts: 1.0, computer_science: 0.6 },
      work_style: { hands_on: 0.8, mixed: 0.7, technical: 0.6 }
    }
  },
  "Teacher": {
    stream: "Arts",
    description: "Educate students in arts, literature, social sciences, and humanities. Inspire creativity and critical thinking in the next generation.",
    jk_context: "JKSSB recruits teachers regularly. Positions in schools, colleges, and universities. Special focus on multilingual education needs.",
    attributes: {
      interests: { helping_people: 0.9, reading: 0.8, creative_writing: 0.6 },
      skills: { communication: 1.0, leadership: 0.7, teamwork: 0.8 },
      environment: { helping_others: 0.9, collaborative_team: 0.8, office_environment: 0.6 },
      motivation: { positive_impact: 0.9, helping_communities: 0.8, stability: 0.8 },
      location: { stay_jk: 0.9, family_close: 0.8, india_flexible: 0.5 },
      academic_strengths: { languages: 0.9, social_studies: 0.8, arts: 0.7 },
      work_style: { mixed: 0.8, theoretical: 0.6, hands_on: 0.6 }
    }
  },
  "Hospitality Manager": {
    stream: "Vocational",
    description: "Manage hotels, restaurants, or other hospitality businesses. Focus on customer service and creating positive experiences for guests.",
    jk_context: "Booming tourism industry in J&K. Hotel management institutes provide training. Seasonal employment opportunities in tourist destinations.",
    attributes: {
      interests: { helping_people: 0.8, business: 0.7, cooking: 0.6 },
      skills: { communication: 0.9, leadership: 0.8, teamwork: 0.9 },
      environment: { fast_paced: 0.8, collaborative_team: 0.9, helping_others: 0.7 },
      motivation: { helping_communities: 0.6, financial_security: 0.7, recognition: 0.6 },
      location: { stay_jk: 0.9, family_close: 0.7, india_flexible: 0.5 },
      academic_strengths: { languages: 0.7, economics: 0.6, social_studies: 0.5 },
      work_style: { hands_on: 0.9, mixed: 0.8, field_work: 0.6 }
    }
  },
  "Architect": {
    stream: "NonMedical",
    description: "Design buildings and structures that are both functional and aesthetically pleasing. Combine creativity with technical knowledge to create spaces people live and work in.",
    jk_context: "Opportunities in urban development and housing projects. Traditional architecture preservation projects. Smart city initiatives in J&K.",
    attributes: {
      interests: { creative_writing: 0.6, solving_puzzles: 0.8, photography: 0.7 },
      skills: { creativity: 0.9, technical_skills: 0.8, artistic_skills: 0.8 },
      environment: { creative_spaces: 0.9, independent_work: 0.7, office_environment: 0.6 },
      motivation: { creative_expression: 0.8, innovation: 0.7, recognition: 0.6 },
      location: { stay_jk: 0.6, india_flexible: 0.8, international: 0.5 },
      academic_strengths: { mathematics: 0.8, science: 0.7, arts: 0.8 },
      work_style: { mixed: 0.9, hands_on: 0.7, technical: 0.8 }
    }
  }
};

// Enhanced quiz questions matching HTML version exactly
const quizQuestions = [
  {
    field: "stream",
    question: "What is your current academic stream?",
    options: [
      { id: "Medical", text: "Medical (PCB - Physics, Chemistry, Biology)" },
      { id: "NonMedical", text: "Non-Medical (PCM - Physics, Chemistry, Maths)" },
      { id: "Commerce", text: "Commerce (Accounts, Economics, Business Studies)" },
      { id: "Arts", text: "Arts (History, Political Science, Geography, etc.)" },
      { id: "Vocational", text: "Vocational/Technical Stream" },
    ],
  },
  {
    field: "interests",
    question: "What are your main interests and hobbies?",
    subtitle: "Select what genuinely excites and interests you most",
    options: [
      { id: "programming", text: "Programming / Technology" },
      { id: "helping_people", text: "Helping People / Social Work" },
      { id: "solving_puzzles", text: "Solving Puzzles / Analytical Thinking" },
      { id: "creative_writing", text: "Creative Writing / Arts" },
      { id: "sports", text: "Sports / Physical Activities" },
      { id: "music", text: "Music / Performing Arts" },
      { id: "reading", text: "Reading / Research" },
      { id: "debates", text: "Debates / Communication" },
      { id: "cooking", text: "Cooking / Culinary Arts" },
      { id: "gardening", text: "Gardening / Nature" },
      { id: "photography", text: "Photography / Visual Arts" },
      { id: "business", text: "Business / Entrepreneurship" },
    ],
  },
  {
    field: "skills",
    question: "What are your strongest skills and abilities?",
    subtitle: "What do you excel at? What comes naturally to you?",
    options: [
      { id: "analytical_thinking", text: "Analytical Thinking" },
      { id: "communication", text: "Communication" },
      { id: "leadership", text: "Leadership" },
      { id: "problem_solving", text: "Problem Solving" },
      { id: "creativity", text: "Creativity" },
      { id: "teamwork", text: "Teamwork" },
      { id: "technical_skills", text: "Technical Skills" },
      { id: "languages", text: "Languages" },
      { id: "mathematical_ability", text: "Mathematical Ability" },
      { id: "artistic_skills", text: "Artistic Skills" },
    ],
  },
  {
    field: "environment",
    question: "What type of work environment do you prefer?",
    subtitle: "Describe your ideal workplace and working style",
    options: [
      { id: "collaborative_team", text: "Collaborative Team" },
      { id: "independent_work", text: "Independent Work" },
      { id: "fast_paced", text: "Fast-Paced" },
      { id: "research_oriented", text: "Research-Oriented" },
      { id: "outdoor_work", text: "Outdoor Work" },
      { id: "office_environment", text: "Office Environment" },
      { id: "creative_spaces", text: "Creative Spaces" },
      { id: "helping_others", text: "Helping Others Directly" },
    ],
  },
  {
    field: "motivation",
    question: "What motivates you most in work and life?",
    subtitle: "What drives you? What would make your career fulfilling?",
    options: [
      { id: "positive_impact", text: "Making a Positive Impact" },
      { id: "solving_problems", text: "Solving Complex Problems" },
      { id: "financial_security", text: "Financial Security" },
      { id: "creative_expression", text: "Creative Expression" },
      { id: "helping_communities", text: "Helping Communities" },
      { id: "innovation", text: "Innovation" },
      { id: "stability", text: "Stability" },
      { id: "recognition", text: "Recognition" },
    ],
  },
  {
    field: "location",
    question: "How important is location flexibility for your career?",
    subtitle: "Consider your preferences for staying in J&K vs exploring other opportunities",
    options: [
      { id: "stay_jk", text: "Want to build career in J&K" },
      { id: "india_flexible", text: "Open to working anywhere in India" },
      { id: "international", text: "Interested in international opportunities" },
      { id: "remote_friendly", text: "Prefer remote/flexible work options" },
      { id: "family_close", text: "Need to stay close to family" },
    ],
  },
  {
    field: "academic_strengths",
    question: "What are your academic strengths?",
    subtitle: "Which subjects do you perform best in and enjoy studying?",
    options: [
      { id: "mathematics", text: "Mathematics" },
      { id: "science", text: "Science Subjects" },
      { id: "languages", text: "Languages" },
      { id: "social_studies", text: "Social Studies" },
      { id: "arts", text: "Arts" },
      { id: "computer_science", text: "Computer Science" },
      { id: "economics", text: "Economics" },
    ],
  },
  {
    field: "work_style",
    question: "Do you prefer practical hands-on work or theoretical/research-based work?",
    subtitle: "Think about how you like to learn and work",
    options: [
      { id: "hands_on", text: "Practical, hands-on work" },
      { id: "theoretical", text: "Theoretical and research-based" },
      { id: "mixed", text: "Combination of both" },
      { id: "technical", text: "Technical and laboratory work" },
      { id: "field_work", text: "Field work and outdoor activities" },
    ],
  },
];

// Advanced matching algorithm from HTML version
const weights: Record<string, number> = {
  interests: 0.25,
  skills: 0.20,
  environment: 0.15,
  motivation: 0.15,
  location: 0.10,
  academic_strengths: 0.10,
  work_style: 0.05,
};

const getStreamCompatibilityBonus = (userStream: string, careerStream: string) => {
  if (userStream === careerStream) {
    return 1.2; // 20% bonus for same stream
  } else {
    // Cross-stream compatibility matrix
    const compatibility: Record<string, Record<string, number>> = {
      "Medical": { "Arts": 0.7, "Commerce": 0.6, "NonMedical": 0.5, "Vocational": 0.4 },
      "NonMedical": { "Commerce": 0.8, "Arts": 0.6, "Medical": 0.5, "Vocational": 0.7 },
      "Commerce": { "NonMedical": 0.8, "Arts": 0.7, "Medical": 0.6, "Vocational": 0.6 },
      "Arts": { "Commerce": 0.7, "Medical": 0.7, "NonMedical": 0.6, "Vocational": 0.5 },
      "Vocational": { "NonMedical": 0.7, "Commerce": 0.6, "Arts": 0.5, "Medical": 0.4 }
    };
    
    return compatibility[userStream]?.[careerStream] || 0.5;
  }
};

const calculateCareerMatch = (userResponses: Record<string, string>, careerProfile: CareerProfile): number => {
  let totalScore = 0;
  let weightSum = 0;
  
  for (const [aspect, weight] of Object.entries(weights)) {
    if (userResponses[aspect] && careerProfile.attributes[aspect]) {
      const userValue = userResponses[aspect];
      const careerScores = careerProfile.attributes[aspect];
      
      // Get relevance score for user's choice
      const relevanceScore = careerScores[userValue] || 0;
      
      // Apply non-linear scaling to emphasize high matches
      const scaledScore = Math.pow(relevanceScore, 1.5);
      
      totalScore += scaledScore * weight;
      weightSum += weight;
    }
  }
  
  // Normalize to 0-1 scale
  const baseScore = weightSum > 0 ? totalScore / weightSum : 0;
  
  // Apply stream compatibility bonus/penalty
  const streamBonus = getStreamCompatibilityBonus(userResponses.stream, careerProfile.stream);
  
  // Add randomness factor to prevent identical results
  const randomFactor = 0.95 + (Math.random() * 0.1); // ±5% variation
  
  return Math.min(1.0, baseScore * streamBonus * randomFactor);
};

const getMatchIndicator = (score: number) => {
  if (score >= 0.8) return "🌟 Excellent Match";
  if (score >= 0.6) return "✨ Good Match";
  return "💫 Fair Match";
};

// We don't need to redeclare the global types as they're already defined in lib.dom.d.ts

// QuizContent Component
function QuizContent() {
  const { i18n } = useTranslation('common', { useSuspense: false });
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState<CareerMatch[]>([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("en");
  
  // Speech synthesis states
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const utteranceRef = useRef<globalThis.SpeechSynthesisUtterance | null>(null);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setCurrentLanguage(lang);
    
    // Cancel any ongoing speech when language changes
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };
  
  // Initialize speech synthesis - exactly matching quiz page approach
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      // Get available voices
      const getVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
      };
      
      // Get voices on initial load
      getVoices();
      
      // Listen for voices changed event (needed for some browsers)
      window.speechSynthesis.onvoiceschanged = getVoices;
      
      // Cleanup function
      return () => {
        if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
          window.speechSynthesis.onvoiceschanged = null;
        }
      };
    }
  }, []);
  
  // Read question aloud when it changes - exactly matching quiz page
  useEffect(() => {
    if (!hasSubmitted && !loading && typeof window !== 'undefined' && window.speechSynthesis && currentQuestion) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      // Create a new utterance for the current question
      speakQuestion();
    }
  }, [currentStep, hasSubmitted, loading, currentLanguage]);
  
  // This effect was replaced by the one above that exactly matches the quiz page approach
  
  // We've replaced this with the effect above that matches the quiz page approach

  const progressPercentage = ((currentStep + 1) / quizQuestions.length) * 100;
  const currentQuestion = quizQuestions[currentStep];
  
  // Function to speak the current question - exactly matching quiz page implementation
  const speakQuestion = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis || !currentQuestion) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    // Create text to speak - include subtitle if available
    let textToSpeak = currentQuestion.question;
    if (currentQuestion.subtitle) {
      textToSpeak += '. ' + currentQuestion.subtitle;
    }
    
    // Create a new utterance with the global type - exactly as in quiz page
    const utterance = new globalThis.SpeechSynthesisUtterance(textToSpeak);
    utteranceRef.current = utterance;
    
    // Set language based on current language selection - exactly as in quiz page
    utterance.lang = currentLanguage === 'en' ? 'en-US' : 'ur-PK';
    
    // Set speaking state to true when speech starts - exactly as in quiz page
    utterance.onstart = () => setIsSpeaking(true);
    
    // Set speaking state to false when speech ends - exactly as in quiz page
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    // Start speaking
    window.speechSynthesis.speak(utterance);
  };

  
  // Function to stop speaking
  const stopSpeaking = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };
  
  // Toggle speech function
  const toggleSpeech = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakQuestion();
    }
  };

  const handleNext = () => {
    // Stop any ongoing speech
    stopSpeaking();
    
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleAnalyze();
    }
  };

  const handlePrevious = () => {
    // Stop any ongoing speech
    stopSpeaking();
    
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleAnalyze = () => {
    // Validate all fields are filled
    if (Object.values(responses).length < quizQuestions.length || Object.values(responses).some(value => !value)) {
      alert('Please fill in all required fields to get accurate recommendations.');
      return;
    }

    setLoading(true);
    setHasSubmitted(true);

    // Simulate processing time like HTML version
    setTimeout(() => {
      const allMatches: CareerMatch[] = [];

      // Calculate matches for all careers
      for (const [careerName, careerProfile] of Object.entries(careerProfiles)) {
        const matchScore = calculateCareerMatch(responses, careerProfile);
        
        allMatches.push({
          name: careerName,
          category: careerProfile.stream,
          description: careerProfile.description,
          jk_context: careerProfile.jk_context,
          similarity: matchScore,
          isStreamMatch: responses.stream === careerProfile.stream
        });
      }

      // Sort by match score and get top 3
      allMatches.sort((a, b) => b.similarity - a.similarity);
      setMatches(allMatches.slice(0, 3));
      setLoading(false);
    }, 2500);
  };

  const handleRestart = () => {
    // Stop any ongoing speech
    stopSpeaking();
    
    setCurrentStep(0);
    setResponses({});
    setMatches([]);
    setHasSubmitted(false);
    setLoading(false);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#FAF3E0] shadow-lg rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700">
          <div className="px-4 py-5 sm:p-8">

            {/* Language Toggle */}
            <div className="flex justify-end mb-6">
              <div className="inline-flex rounded-md shadow-sm" role="group">
                <button
                  onClick={() => changeLanguage("en")}
                  className={`px-4 py-2 text-sm font-medium rounded-l-lg ${
                    currentLanguage === "en" ? "bg-teal-600 text-white" : "bg-white text-gray-700 dark:bg-gray-700 dark:text-gray-200"
                  } border`}
                >
                  English
                </button>
                <button
                  onClick={() => changeLanguage("ur")}
                  className={`px-4 py-2 text-sm font-medium rounded-r-lg ${
                    currentLanguage === "ur" ? "bg-teal-600 text-white" : "bg-white text-gray-700 dark:bg-gray-700 dark:text-gray-200"
                  } border`}
                >
                  اردو
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            {!hasSubmitted && (
              <div className="relative pt-1 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-teal-600">
                    {currentStep + 1} / {quizQuestions.length}
                  </span>
                  <span className="text-sm font-semibold text-teal-600">
                    {Math.round(progressPercentage)}% Complete
                  </span>
                </div>
                <div className="overflow-hidden h-3 mb-4 text-xs flex rounded-full bg-teal-200">
                  <motion.div
                    initial={{ width: `${(currentStep / quizQuestions.length) * 100}%` }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.5 }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-teal-500"
                  />
                </div>
              </div>
            )}

            {/* Question Section */}
            {!hasSubmitted && currentQuestion && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-[#3B3B3B]">
                    {currentQuestion.question}
                  </h2>
                  <button
                    onClick={toggleSpeech}
                    className="p-2 rounded-full bg-teal-100 hover:bg-teal-200 dark:bg-teal-600/20 dark:hover:bg-teal-600/30 transition-colors"
                    aria-label={isSpeaking ? "Stop speaking" : "Speak question"}
                    title={isSpeaking ? "Stop speaking" : "Speak question"}
                  >
                    {isSpeaking ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-700 dark:text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-teal-700 dark:text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    )}
                  </button>
                </div>
                <div className="space-y-4">
                  {currentQuestion.options.map((option) => (
                    <motion.div key={option.id} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                      <button
                        type="button"
                        className={`w-full p-5 font-bold text-left border-2 rounded-xl text-gray-900 dark:text-[#323232] ${
                          responses[currentQuestion.field] === option.id
                            ? "border-teal-500 bg-teal-50 dark:bg-teal-600/20"
                            : "border-gray-300 hover:border-gray-400 dark:border-[#a9a9a9] dark:hover:border-[#616161]"
                        }`}
                        onClick={() => setResponses({ ...responses, [currentQuestion.field]: option.id })}
                      >
                        {option.text}
                      </button>
                    </motion.div>
                  ))}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="px-6 py-3 rounded-lg bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200 disabled:opacity-50"
                  >
                    Previous
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    disabled={!responses[currentQuestion.field]}
                    className="px-6 py-3 rounded-lg bg-teal-600 text-white dark:bg-teal-500 dark:text-gray-100 disabled:opacity-50"
                  >
                    {currentStep === quizQuestions.length - 1 ? "🔍 Analyze" : "Next"}
                  </motion.button>
                </div>
              </div>
            )}

            {/* Results Section */}
            {hasSubmitted && !loading && (
              <div>
                <h2 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-[#3B3B3B]">
                  Your Recommended Career Matches
                </h2>
                <div className="space-y-4">
                  {matches.map((match, idx) => (
                    <div key={idx} className="p-4 rounded-lg border bg-gray-50 dark:bg-[#404040] dark:border-gray-600">
                      <div className="flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-[#bbe1d6]">{match.name}</h3>
                        <span className="text-sm font-medium text-green-600">
                          {(match.similarity * 100).toFixed(1)}% Match
                        </span>
                      </div>
                      <p className="mt-2 text-gray-800 dark:text-gray-200">{match.description}</p>
                      <p className="text-sm mt-1 text-gray-700 dark:text-gray-300">🏔️ {match.jk_context}</p>
                      <p className="text-sm mt-2 text-gray-800 dark:text-gray-200">{getMatchIndicator(match.similarity)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="animate-spin h-12 w-12 border-4 border-teal-200 border-t-teal-600 rounded-full"></div>
                <p className="mt-4 text-gray-800 dark:text-gray-100">Analyzing your profile...</p>
              </div>
            )}

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}


export default function CareerRecommPage() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen">Loading...</div>}>
      <QuizContent />
    </Suspense>
  );
}
