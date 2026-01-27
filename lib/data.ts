export const projects = [
  // 🔥 Highlight Project

  // <------------------JEEVA------------------------------->
  {
    title: "JEEVA (in progress)",
    category: "Full-Stack | MERN",
    tech: [
      "MERN",
      "Python",
      "Flask",
      "SQL",
      "MongoDB",
      "JWT Authentication",
      "Git",
    ],
    description: `Developed JEEVA (Joint Enterprise for Excellence in Vitality Assurance), a scalable Digital Health Record Management System aimed at secure storage, management, and analysis of patient medical data. The system enables centralized access to electronic health records, improves healthcare data accuracy, and supports data-driven decision-making through integrated machine learning services.

    The application is built using a modular full-stack architecture with a focus on security, scalability, and real-world healthcare workflows. It reduces manual record handling, enhances operational efficiency, and ensures data privacy through controlled access mechanisms.

    <u>My Role – ML Services Developer</u>
    • Designed and developed machine learning services for healthcare data processing and analysis
    • Implemented ML pipelines for data preprocessing, feature extraction, and model integration
    • Exposed ML functionalities through RESTful APIs for seamless backend integration
    • Collaborated with frontend and backend team members to integrate ML services into the system workflow
    • Contributed to model optimization, validation, and performance evaluation

    <u>Key Features</u>
    • Centralized electronic health record (EHR) management
    • Secure authentication and role-based access control
    • ML-powered data analysis and insights
    • Modular, scalable system architecture
    • Real-time data access for authorized users

    <u>Technologies & Tools</u>
    • Machine Learning: Python, Scikit-learn
    • Backend: Flask, Node
    • Frontend: React
    • Database: SQL / MongoDB
    • APIs & Tools: REST APIs, JWT Authentication, Git 
    
    <u>Project Type</u> - Team Project
    <u>Contributers</u> - Anikesh Sharma, Anuj Raghuwanshi, Amarjeet Kumar
    
    `,
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/anikesh-17",
    demo: "#",
  },

  // <------------------TripCasa------------------------------->

  {
    title: "TripCasa – Rental Property Web App",
    category: "Full-Stack",
    tech: ["MVC", "REST APIs", "Passport.js", "Node.js", "Express", "MongoDB"],
    description: `TripCasa is a full-stack web application that allows users to list, rent, and review properties. It supports full CRUD functionality, user authentication, and review management.

    🚀 Key Features:
    • User authentication with login and signup (Passport.js)
    • Create, update, and delete property listings
    • Add, edit, and delete reviews or opinions
    • Middleware and form validations using Joi
    • Session handling with cookies
    • File uploads and cloud storage via Multer and Cloudinary
    • Deployed on Render (free cloud hosting)

    💡 What I Learned:
    • Express middleware and validation
    • Cookie-based session management
    • Full deployment workflow using Render
    • UI design with HTML, CSS, Bootstrap, and EJS

    🧰 Tech Stack:
    HTML, CSS, Bootstrap, EJS, Node.js, Express.js, MongoDB, Mongoose, Passport.js, Cloudinary, Multer, Joi`,
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/anikesh-17/Trip-casa-project",
    demo: "https://tripcasa.onrender.com/listings",
  },

  // <------------------Multipurpose AI Platform------------------------------->
  {
    title: "Multipurpose AI Platform",
    category: "AI/ML",
    tech: ["Python", "Pandas", "TF-IDF", "Numpy", "Scikit-learn", "Streamlit"],
    description: `I’ve developed five distinct machine learning models, each tackling a unique problem! This journey has been an amazing learning experience, and I’m excited to showcase the different use cases I’ve explored:
    1. ⚽ Football Match Predictor: Using team statistics, performance data, and machine learning techniques to predict the outcomes of football matches. This model helps analyze team strength and provides an insight into potential match results.
    2. 🔠 Autocorrect Model: Built a smart autocorrect system that suggests correct spellings based on user inputs. The model compares text input with a large corpus using text similarity techniques like Jaccard Distance to recommend the most likely words.
    3. 🛒 Product Recommendation System (User-to-User): Designed a collaborative filtering system that recommends products to users based on their similarity with other users. The model analyzes historical data to suggest items that similar users liked.
    4. 📝 Product Recommendation System (Review-Based): Leveraging natural language processing (NLP) to analyze customer reviews and recommend products based on review sentiment and feedback. This model focuses on extracting insights from what users are saying about the products.
    5. 😊 Sentiment Analysis Model: This model classifies customer reviews into positive, negative, or neutral sentiments, helping businesses understand customer feedback at scale. It processes large datasets of text to derive actionable insights.

    Technologies used:
    -> Python for model building and data processing
    -> Pandas, NumPy for data manipulation
    -> Scikit-learn for machine learning algorithms
    -> Streamlit to create a web interface for easy model deployment
    -> Natural Language Processing (NLP) for handling text data`,

    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/anikesh-17/anikesh-ML-Project",
    demo: "#",
  },

  // <------------------Career Path API------------------------------->
  {
    title: "Career Path API",
    category: "AI + Backend",
    tech: ["FastAPI", "Gemini API", "Python"],
    description: `I've developed a Career Path API using FastAPI and integrated it with the Gemini API to provide personalized career suggestions. This API allows users to input their name, existing skills, and future goals, and receive tailored career advice on what to pursue and what to avoid.

    Technologies Used:
    -> FastAPI: For building the web framework
    -> Python: As the primary programming language
    -> Gemini API: For generating career path suggestions based on user input

    Use Case:
    This API is designed to help individuals navigate their career journey by offering personalized advice based on their current skills and future goals. Whether you're looking to transition into a new field or advance in your current one, this tool provides actionable insights to guide your decisions.`,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/anikesh-17/career-recommendation",
    demo: "#",
  },

  // <------------------House Price Prediction------------------------------->
  {
    title: "House Price Prediction",
    category: "ML",
    tech: ["Python", "Regression", "XGBoost", "Matplotlib"],
    description:
      "Real estate value prediction model using advanced regression analysis and feature engineering, trained and optimised for increased forecast accuracy.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/anikesh-17/House-Price-Prediction",
    demo: "#",
  },

  // <----------------Movie Recommendation System----------------->
  {
    title: "Movie Recommendation System",
    category: "NLP",
    tech: ["Python", "NLP", "Cosine Similarity"],
    description:
      "Content-based movie recommender utilising plot embeddings to identify similar films and generate personalised watch suggestions.",
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/anikesh-17/Movie-Recommendation",
    demo: "#",
  },

  // <----------------IBM Fitness AI Agent----------------->
  {
    title: "IBM Fitness AI Agent",
    category: "AI/Cloud",
    tech: ["IBM Watson", "AutoAI", "NLP", "Python"],
    description:
      "A Fitness AI assistant built with IBM cloud services achieving 92% prediction accuracy, backed by IBM Watson AutoAI and Watsonx cloud models.",
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800",
    github: "https://github.com/anikesh-17",
    demo: "#",
  },
];
