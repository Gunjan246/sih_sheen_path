# Sheen Path

*Sheen Path* is a web platform designed to guide students in their *career and educational journeys*. It simplifies access to opportunities, provides quizzes and challenges, and empowers users to make informed decisions about their future.

---

## 🌐 Live Demo

👉 [Sheen Path – Live Website](https://sheen-path.vercel.app/)

---

## ✨ Features

•⁠  ⁠*Career Guidance Dashboard*  
  Navigate through dedicated sections like About, Challenges, Why, Features, Stories, Feedback.

•⁠  ⁠*Interactive Quizzes*  
  - Career Quiz to help students find suitable paths.  
  - Stream Quiz for guiding subject / stream choice.  

•⁠  ⁠*User Authentication*  
  Login & Sign Up functionality to personalize the experience.

•⁠  ⁠*Multi-language Support*  
  Available in *English, हिंदी, اردو* with seamless language switching.

•⁠  ⁠*Responsive UI*  
  Optimized design for desktop, tablet, and mobile screens.

•⁠  ⁠*User Stories & Testimonials*  
  Real experiences from other students to inspire decision-making.

•⁠  ⁠*Feedback Module*  
  Users can share feedback to help improve the platform.

•⁠  ⁠*Dark/Light Theme Toggle*  
  Accessible design with easy theme switching.

•⁠  ⁠*Educational Resources*  
  Guidance and curated resources to help students explore options.

•⁠  ⁠*Scalable Design*  
  Built with modular components and extendable for future features.

---

## 🛠️ Tech Stack

•⁠  ⁠*Frontend:* Next.js (React Framework)  
•⁠  ⁠*Styling:* Tailwind CSS  
•⁠  ⁠*Authentication:* NextAuth.js (JWT-based)  
•⁠  ⁠*Deployment:* Vercel  
•⁠  ⁠*State Management:* React Context API  

---

## ⚡ Getting Started  

### Prerequisites  
- Node.js (v14 or later)  
- npm or yarn  

### Installation  

```bash
# Clone the repository
git clone https://github.com/your-username/sheen-path.git
cd fe-sheenPath

# Install dependencies
npm install
# or
yarn install

# Run development server
npm run dev
# or
yarn dev
---

## 📂 Project Structure

```bash
sheen-path/
├── public/                     # Static assets (icons, images, logos, favicons)
│   ├── favicon.ico
│   ├── images/
│   └── icons/
│
├── src/
│   ├── components/             # Reusable UI components
│   │   ├── ui/                 # Buttons, Toggles, Inputs, Modals
│   │   ├── layout/             # Navbar, Footer, Sidebar
│   │   └── quiz/               # Quiz-related components
│   │
│   ├── pages/                  # Next.js page-based routing
│   │   ├── index.tsx           # Home page
│   │   ├── about.tsx           # About page
│   │   ├── challenges.tsx      # Challenges page
│   │   ├── features.tsx        # Features page
│   │   ├── stories.tsx         # Stories/Testimonials page
│   │   ├── feedback.tsx        # Feedback page
│   │   ├── career-quiz.tsx     # Career quiz
│   │   ├──  stream-quiz.tsx     # Stream quiz
│   │   └── motivation.tsx      # motivation page
│   │
│   ├── styles/                 # Global styles and Tailwind config
│   │   ├── globals.css
│   │   └── tailwind.css
│   │
│   ├── context/                # Context providers (Auth, Theme, Language)
│   │   ├── AuthContext.tsx
│   │   ├── ThemeContext.tsx
│   │   └── LanguageContext.tsx
│   │
│   ├── utils/                  # Helper functions
│   │   ├── api.ts              # API calls
│   │   ├── constants.ts        # Static constants
│   │   └── helpers.ts          # Utility functions
│   │
│   └── lib/                    # Configurations and setup
│       ├── auth.ts             # NextAuth config
│       └── i18n.ts             # Internationalization config
│
├── .env.local                  # Environment variables (API keys, secrets)
├── .gitignore                  # Files ignored by git
├── package.json
├── tailwind.config.js
├── next.config.js
└── README.md
```
---

### Accessibility Features

- High contrast visuals
- Large clickable areas
- Screen reader support
- Keyboard navigation
- WCAG 2.1 compliant

## Multilingual Support

The application supports both English and Urdu languages. Users can switch between languages from their profile settings.

## Offline Support

Sheen Path is built as a Progressive Web App (PWA) with service workers to enable offline functionality. Users can access core features even without an internet connection.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Government of Jammu and Kashmir Education Department
- Career counselors and education experts who provided domain knowledge
