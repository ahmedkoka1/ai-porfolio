// Portfolio Data - Based on CV
export const personalInfo = {
  name: "Ahmed Mohamed Ahmed Koka",
  title: "AI Engineer | Machine Learning Developer",
  email: "ahmedkoka123476@gmail.com",
  phone: "01061619748",
  location: "Shebin El-Kom, Menoufia, Egypt",
  linkedin: "https://www.linkedin.com/in/ahmedkoka1",
  github: "https://github.com/ahmedkoka1",
  summary: "AI Engineer with strong experience in Machine Learning, NLP, and Computer Vision, with a focus on model evaluation, data analysis, and providing high-quality feedback for AI systems. Skilled in analyzing model outputs and improving performance through detailed annotations and insights.",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AhmedKoka"
};

export const skills = {
  programming: [
    { name: "Python", level: 95 },
    { name: "C++", level: 70 },
    { name: "SQL", level: 75 },
    { name: "JavaScript", level: 60 },
  ],
  frameworks: [
    { name: "TensorFlow", level: 85 },
    { name: "PyTorch", level: 80 },
    { name: "Keras", level: 90 },
    { name: "Scikit-learn", level: 90 },
    { name: "FastAPI", level: 85 },
    { name: "Flask", level: 85 },
  ],
  ml: [
    { name: "Machine Learning", level: 92 },
    { name: "Deep Learning", level: 90 },
    { name: "Computer Vision", level: 88 },
    { name: "NLP", level: 85 },
    { name: "LLMs & Generative AI", level: 80 },
    { name: "RAG Systems", level: 75 },
    { name: "Prompt Engineering", level: 82 },
    { name: "LangChain", level: 78 },
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "Docker", level: 70 },
    { name: "Jupyter", level: 95 },
    { name: "Google Colab", level: 92 },
    { name: "Linux", level: 75 },
    { name: "VS Code", level: 95 },
  ],
  databases: [
    { name: "PostgreSQL", level: 75 },
    { name: "MongoDB", level: 70 },
    { name: "Redis", level: 65 },
    { name: "Vector Databases", level: 72 },
  ]
};

export const projects = [
  {
    id: 1,
    title: "LLM-powered RAG Chatbot",
    description: "Developed a Retrieval-Augmented Generation chatbot using LangChain and OpenAI APIs for intelligent document question answering. Implemented vector embeddings and semantic search for accurate responses.",
    technologies: ["LangChain", "OpenAI GPT-4", "Pinecone", "FastAPI", "React"],
    impact: "Achieved 92% accuracy in answering domain-specific queries",
    category: "AI/LLM",
    featured: true,
    icon: "bot"
  },
  {
    id: 2,
    title: "Autonomous Driving Simulation",
    description: "Built a self-driving car simulation using computer vision and deep learning. Implemented lane detection, object detection, and real-time navigation decision-making systems.",
    technologies: ["Python", "OpenCV", "TensorFlow", "CNN", "YOLO"],
    impact: "Processed 30+ FPS video streams with 95% detection accuracy",
    category: "Computer Vision",
    featured: true,
    icon: "car"
  },
  {
    id: 3,
    title: "Face Recognition Attendance System",
    description: "Developed an automated attendance system using face detection and recognition with OpenCV and deep learning. Integrated database for efficient storage and management.",
    technologies: ["OpenCV", "Deep Learning", "Python", "SQLite"],
    impact: "Reduced attendance tracking time by 80% with 98% accuracy",
    category: "Computer Vision",
    featured: true,
    icon: "scan"
  },
  {
    id: 4,
    title: "Smart Parking System",
    description: "Designed an intelligent parking system using image processing and computer vision. Detected available parking spaces and provided real-time monitoring.",
    technologies: ["Python", "OpenCV", "CNN", "Image Processing"],
    impact: "Achieved 94% detection accuracy with real-time processing",
    category: "Computer Vision",
    featured: false,
    icon: "parking"
  },
  {
    id: 5,
    title: "Spam Email Classifier",
    description: "NLP-based spam detection system using machine learning and natural language processing techniques.",
    technologies: ["Python", "NLTK", "Scikit-learn", "TF-IDF", "Naive Bayes"],
    impact: "95% accuracy with 0.02% false positive rate",
    category: "NLP",
    featured: false,
    icon: "mail"
  },
  {
    id: 6,
    title: "House Price Prediction",
    description: "Predictive model using XGBoost and Gradient Boosting algorithms for accurate house price estimation.",
    technologies: ["Python", "XGBoost", "Scikit-learn", "Pandas", "Matplotlib"],
    impact: "Reduced prediction error by 25% compared to baseline models",
    category: "Machine Learning",
    featured: false,
    icon: "home"
  },
  {
    id: 7,
    title: "Movie Recommendation System",
    description: "Collaborative filtering-based recommendation system using MovieLens dataset for personalized movie suggestions.",
    technologies: ["Python", "Scikit-learn", "Pandas", "Collaborative Filtering"],
    impact: "Achieved 85% user satisfaction in A/B testing",
    category: "Machine Learning",
    featured: false,
    icon: "film"
  },
  {
    id: 8,
    title: "University Course Management API",
    description: "Full REST API with authentication and authorization for managing students, courses, and grades.",
    technologies: ["FastAPI", "Python", "JWT", "PostgreSQL", "Docker"],
    impact: "Serves 1000+ daily requests with 99.9% uptime",
    category: "Backend",
    featured: false,
    icon: "book"
  },
  {
    id: 9,
    title: "E-Commerce Backend",
    description: "Built backend with JWT authentication, product/order management, and integrated payment gateway.",
    technologies: ["Django", "Python", "Stripe", "PostgreSQL", "Redis"],
    impact: "Processes 500+ daily transactions",
    category: "Backend",
    featured: false,
    icon: "shopping"
  },
  {
    id: 10,
    title: "MNIST Handwritten Digit Recognition",
    description: "CNN model achieving 99% accuracy for handwritten digit classification.",
    technologies: ["Python", "TensorFlow", "Keras", "CNN"],
    impact: "99% accuracy on test dataset with 0.3% error rate",
    category: "Deep Learning",
    featured: false,
    icon: "edit"
  }
];

export const experience = [
  {
    id: 1,
    title: "Machine Learning Intern",
    company: "NTI (National Telecommunication Institute)",
    period: "Aug 2023 - Present",
    location: "Egypt",
    responsibilities: [
      "Developed student performance prediction model using regression techniques achieving 92% accuracy",
      "Built spam email classifier with 95% accuracy using NLP and text processing",
      "Created house price prediction system using XGBoost and Gradient Boosting",
      "Designed CNN models for image classification (Cats vs Dogs) with 97% accuracy",
      "Implemented collaborative filtering for movie recommendation system"
    ],
    technologies: ["Python", "Scikit-learn", "TensorFlow", "Keras", "NLP"]
  },
  {
    id: 2,
    title: "Deep Learning & Computer Vision Intern",
    company: "Creativa Hub Menofia",
    period: "Mar 2024 - May 2024",
    location: "Egypt",
    responsibilities: [
      "Developed real-time face mask detection system using CNN and OpenCV",
      "Preprocessed datasets and optimized model performance",
      "Deployed real-time detection systems for production environments",
      "Built face recognition attendance system with 98% accuracy"
    ],
    technologies: ["OpenCV", "CNN", "Deep Learning", "Python", "TensorFlow"]
  },
  {
    id: 3,
    title: "Backend Development Intern",
    company: "ITI (Information Technology Institute)",
    period: "2024",
    location: "Egypt",
    responsibilities: [
      "Developed RESTful APIs using Flask, Django, and FastAPI",
      "Implemented JWT authentication and authorization systems",
      "Designed database schemas and integrated with backend frameworks",
      "Built scalable backend services for real-world applications"
    ],
    technologies: ["Python", "FastAPI", "Django", "Flask", "PostgreSQL", "REST APIs"]
  }
];

export const certificates = [
  {
    id: 1,
    title: "Generative AI",
    issuer: "ITI / NVIDIA DLI",
    period: "35 Hours",
    score: "Certificate",
    description: "Intensive training on Generative AI concepts, including diffusion models, GANs, and NVIDIA framework for AI model development and deployment."
  },
  {
    id: 2,
    title: "Deep Learning & Machine Learning",
    issuer: "HAAWWI",
    period: "Training Program",
    score: "98%",
    description: "Advanced training in Deep Learning architectures (CNNs, RNNs) and AI model deployment."
  },
  {
    id: 3,
    title: "Machine Learning",
    issuer: "NTI",
    period: "120 Hours",
    score: "Certificate",
    description: "120-hour summer training covering supervised and unsupervised learning, algorithms, and ML topics."
  },
  {
    id: 4,
    title: "Computer Vision",
    issuer: "NTI",
    period: "120 Hours",
    score: "92%",
    description: "120-hour summer training covering Computer Vision, Deep Learning, and Freelancing Skills."
  },
  {
    id: 5,
    title: "Backend Development",
    issuer: "ITI",
    period: "Training Program",
    score: "Certificate",
    description: "Focused on backend frameworks (Flask, Django, FastAPI), RESTful API design, and database integration."
  },
  {
    id: 6,
    title: "Data Analysis Using SQL",
    issuer: "Creativa Hub Menoufia",
    period: "Workshop",
    score: "Certificate",
    description: "Hands-on experience in database management, data manipulation, and analytical queries."
  },
  {
    id: 7,
    title: "Problem Solving",
    issuer: "ICPC Community",
    period: "Competition",
    score: "Participant",
    description: "Strengthened algorithmic thinking, competitive programming, and data structure proficiency."
  }
];

export const education = {
  degree: "Bachelor in Computer Science",
  institution: "Faculty of Electronic Engineering, Menoufia University",
  period: "2022 - 2026",
  location: "Menouf, Egypt",
  gpa: "Excellent",
  coursework: [
    "Data Structures",
    "Algorithms",
    "Operating Systems",
    "Computer Architecture",
    "Artificial Intelligence",
    "Embedded Systems",
    "Linear Algebra",
    "Calculus",
    "Probability & Statistics"
  ]
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Fluent" }
];

export const hobbies = [
  "Reading",
  "Photography",
  "Music",
  "Sports",
  "Competitive Programming"
];