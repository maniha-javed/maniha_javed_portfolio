/**
 * ==========================================================================
 * Portfolio Data Configuration — Maniha Javed
 * --------------------------------------------------------------------------
 * Easily update your personal links, skills, and project entries below.
 * No build step is required: save this file and refresh index.html.
 * ==========================================================================
 */

window.PORTFOLIO_DATA = {
  /**
   * 1. Personal Links & Contact Placeholders
   * Replace the placeholder strings below with your real email and URLs.
   */
  profile: {
    email: "[ADD YOUR EMAIL]",
    githubUrl: "[ADD GITHUB PROFILE LINK]",
    linkedinUrl: "[ADD LINKEDIN PROFILE LINK]"
  },

  /**
   * 2. Skills Organized by Category
   * To add a new skill, append an object to the relevant category's `items` array:
   * { name: "Skill Name", badge: "AB", levelLabel: "Proficient", progress: 80 }
   */
  skillCategories: [
    {
      category: "Programming",
      icon: "code",
      items: [
        { name: "Python", badge: "Py", levelLabel: "Proficient", progress: 85 },
        { name: "SQL", badge: "SQL", levelLabel: "Intermediate", progress: 78 },
        { name: "C++", badge: "C++", levelLabel: "Foundational", progress: 72 }
      ]
    },
    {
      category: "Data Analysis",
      icon: "chart",
      items: [
        { name: "Excel", badge: "XLS", levelLabel: "Proficient", progress: 84 },
        { name: "Pandas", badge: "PD", levelLabel: "Proficient", progress: 85 },
        { name: "NumPy", badge: "NP", levelLabel: "Intermediate", progress: 80 },
        { name: "Data Cleaning", badge: "ETL", levelLabel: "Proficient", progress: 86 },
        { name: "Exploratory Data Analysis (EDA)", badge: "EDA", levelLabel: "Proficient", progress: 88 },
        { name: "Data Visualization", badge: "VIZ", levelLabel: "Intermediate", progress: 80 }
      ]
    },
    {
      category: "Tools",
      icon: "wrench",
      items: [
        { name: "Jupyter Notebook", badge: "JN", levelLabel: "Proficient", progress: 88 },
        { name: "Google Colab", badge: "GC", levelLabel: "Proficient", progress: 86 },
        { name: "Git", badge: "GIT", levelLabel: "Intermediate", progress: 76 },
        { name: "GitHub", badge: "GH", levelLabel: "Intermediate", progress: 78 }
      ]
    }
  ],

  /**
   * 3. Projects
   * Replace `image` paths if you add new screenshots in assets/images/.
   * Replace `githubUrl` with your real repository URL (e.g., "https://github.com/username/repo").
   * Add a `demoUrl` string (e.g., "https://your-demo-link.com") to display the "View Project" button.
   */
  projects: [
    {
      title: "Student Pass/Fail Prediction",
      category: "Machine Learning",
      image: "assets/images/project-student-prediction.jpg",
      imageAlt: "Student Pass/Fail Prediction dashboard showing study hours scatter plot, confusion matrix, and model comparison",
      description:
        "A machine learning project that predicts student academic performance using study hours and previous exam scores.",
      technologies: [
        "Python",
        "Pandas",
        "Scikit-learn",
        "Logistic Regression",
        "Decision Tree",
        "Random Forest"
      ],
      githubUrl: "[ADD GITHUB REPOSITORY LINK]",
      demoUrl: ""
    },
    {
      title: "Movie Recommendation System",
      category: "Recommendation Engine",
      image: "assets/images/project-movie-recommender.jpg",
      imageAlt: "Movie Recommendation System analytics view showing similarity network graph and ranked movie match cards",
      description:
        "A recommendation system that suggests movies based on user preferences and similarity between movie data.",
      technologies: [
        "Python",
        "Pandas",
        "Machine Learning"
      ],
      githubUrl: "[ADD GITHUB REPOSITORY LINK]",
      demoUrl: ""
    },
    {
      title: "Data Analysis Project",
      category: "Exploratory Data Analysis",
      image: "assets/images/project-eda-analysis.jpg",
      imageAlt: "Exploratory Data Analysis dashboard showing correlation heatmap, distribution histogram, and KPI summary cards",
      description:
        "An exploratory data analysis project focused on cleaning, analyzing, and visualizing datasets to identify meaningful patterns.",
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib"
      ],
      githubUrl: "[ADD GITHUB REPOSITORY LINK]",
      demoUrl: ""
    }
  ]
};
