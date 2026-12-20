export const LEARNING_TRACKS = [
  {
    id: 'web',
    title: 'Web Development',
    icon: '🌐',
    level: 'Beginner → Advanced',
    accent: '#2f6fed',
    description:
      'Build real, responsive interfaces from semantic HTML all the way to React applications and production deployment.',
    skills: ['HTML & CSS', 'JavaScript', 'React', 'APIs', 'Accessibility', 'Deployment'],
    resources: [
      { label: 'Web Development tutorial', href: 'https://www.geeksforgeeks.org/web-development/' },
      { label: 'HTML tutorial', href: 'https://www.geeksforgeeks.org/html-tutorial/' },
      { label: 'CSS tutorial', href: 'https://www.geeksforgeeks.org/css-tutorial/' },
      { label: 'JavaScript tutorial', href: 'https://www.geeksforgeeks.org/javascript-tutorial/' },
    ],
    cta: 'Start the web track',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    icon: '🧠',
    level: 'Beginner → Advanced',
    accent: '#1b8a4b',
    description:
      'The core of problem solving. Arrays, trees, graphs, dynamic programming and the patterns interviewers love.',
    skills: ['Arrays & Strings', 'Trees & Graphs', 'Recursion', 'Dynamic Programming', 'Complexity'],
    resources: [
      { label: 'Data Structures tutorial', href: 'https://www.geeksforgeeks.org/data-structures/' },
      { label: 'Algorithms tutorial', href: 'https://www.geeksforgeeks.org/fundamentals-of-algorithms/' },
      { label: 'Top 50 array problems', href: 'https://www.geeksforgeeks.org/top-50-array-coding-problems-for-interviews/' },
    ],
    cta: 'Start the DSA track',
  },
  {
    id: 'aiml',
    title: 'Artificial Intelligence & ML',
    icon: '🤖',
    level: 'Intermediate → Advanced',
    accent: '#8b5cf6',
    description:
      'From linear regression to neural networks. Understand the maths, then ship small models that actually work.',
    skills: ['Python', 'NumPy & Pandas', 'Supervised Learning', 'Neural Networks', 'Model Evaluation'],
    resources: [
      { label: 'Machine Learning tutorial', href: 'https://www.geeksforgeeks.org/machine-learning/' },
      { label: 'Deep Learning tutorial', href: 'https://www.geeksforgeeks.org/deep-learning-tutorial/' },
      { label: 'Python tutorial', href: 'https://www.geeksforgeeks.org/python-programming-language/' },
    ],
    cta: 'Start the AI/ML track',
  },
  {
    id: 'app',
    title: 'App Development',
    icon: '📱',
    level: 'Beginner → Intermediate',
    accent: '#f97316',
    description:
      'Design and ship mobile apps. Layouts, state, navigation, local storage and publishing to a store.',
    skills: ['UI layouts', 'State management', 'Navigation', 'Local storage', 'App publishing'],
    resources: [
      { label: 'Android development tutorial', href: 'https://www.geeksforgeeks.org/android-tutorial/' },
      { label: 'React Native basics', href: 'https://www.geeksforgeeks.org/react-native/' },
    ],
    cta: 'Start the app track',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: '☁️',
    level: 'Intermediate',
    accent: '#0ea5e9',
    description:
      'Understand how software actually runs in production: containers, CI/CD, cloud basics and monitoring.',
    skills: ['Linux', 'Docker', 'CI/CD', 'Cloud fundamentals', 'Monitoring'],
    resources: [
      { label: 'Cloud Computing tutorial', href: 'https://www.geeksforgeeks.org/cloud-computing/' },
      { label: 'Docker tutorial', href: 'https://www.geeksforgeeks.org/docker-tutorial/' },
      { label: 'DevOps tutorial', href: 'https://www.geeksforgeeks.org/devops-tutorial/' },
    ],
    cta: 'Start the cloud track',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    icon: '🎨',
    level: 'Beginner',
    accent: '#e11d48',
    description:
      'Learn to design interfaces people enjoy using: layout, typography, colour, prototyping and usability testing.',
    skills: ['Design principles', 'Typography', 'Colour systems', 'Prototyping', 'Usability testing'],
    resources: [
      { label: 'UI/UX design tutorial', href: 'https://www.geeksforgeeks.org/ui-ux-design/' },
      { label: 'CSS Flexbox guide', href: 'https://www.geeksforgeeks.org/css-flexbox/' },
    ],
    cta: 'Start the design track',
  },
];

export const POTD_URL = 'https://practice.geeksforgeeks.org/problem-of-the-day';