import {
  Brain,
  Database,
  TrendingUp,
  Code,
  Mail,
  Github,
  Linkedin,
  ChevronDown,
  BarChart3,
  Cpu,
  LineChart,
  BookOpen,
  Award,
  Briefcase,
  GraduationCap,
  MapPin,
  Calendar,
  ExternalLink,
  Download,
  Users,
  Rocket,
  Target,
  TrendingUp as TrendingUpIcon,
} from "lucide-react";
import { useState, useEffect } from "react";

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = [
        "home",
        "about",
        "experience",
        "bootcamp",
        "skills",
        "projects",
        "publications",
        "contact",
      ];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const skillCategories = [
    {
      title: "Machine Learning & AI",
      skills: [
        { name: "Supervised Learning", level: 95 },
        { name: "Deep Learning", level: 90 },
        { name: "Neural Networks", level: 88 },
        { name: "NLP & Transformers", level: 85 },
        { name: "Computer Vision", level: 87 },
        { name: "Reinforcement Learning", level: 80 },
      ],
    },
    {
      title: "Programming & Tools",
      skills: [
        { name: "Python", level: 98 },
        { name: "R", level: 85 },
        { name: "SQL", level: 90 },
        { name: "Git & Version Control", level: 92 },
        { name: "Docker & Kubernetes", level: 82 },
        { name: "Cloud Platforms (AWS/GCP)", level: 85 },
      ],
    },
    {
      title: "Data Science & Analytics",
      skills: [
        { name: "Statistical Analysis", level: 95 },
        { name: "Data Visualization", level: 93 },
        { name: "Feature Engineering", level: 90 },
        { name: "A/B Testing", level: 88 },
        { name: "Time Series Analysis", level: 87 },
        { name: "Big Data Processing", level: 83 },
      ],
    },
    {
      title: "Frameworks & Libraries",
      skills: [
        { name: "TensorFlow & Keras", level: 90 },
        { name: "PyTorch", level: 88 },
        { name: "Scikit-learn", level: 95 },
        { name: "Pandas & NumPy", level: 97 },
        { name: "Apache Spark", level: 80 },
        { name: "MLflow & DVC", level: 82 },
      ],
    },
  ];

  const experience = [
    {
      role: "Senior Data Scientist",
      company: "Tech Innovation Labs",
      location: "Remote",
      period: "Jan 2023 - Present",
      description:
        "Leading ML initiatives and developing production-grade models",
      achievements: [
        "Built real-time recommendation system serving 2M+ users with 40% increase in engagement",
        "Developed automated ML pipeline reducing model deployment time by 60%",
        "Led team of 4 data scientists on predictive analytics projects",
        "Implemented MLOps best practices and monitoring dashboards",
      ],
    },
    {
      role: "Data Scientist",
      company: "Analytics Solutions Inc.",
      location: "New York, NY",
      period: "Jun 2021 - Dec 2022",
      description:
        "Specialized in predictive modeling and business intelligence",
      achievements: [
        "Created customer churn prediction model achieving 92% accuracy",
        "Developed NLP pipeline for sentiment analysis of 500K+ customer reviews",
        "Automated reporting dashboards reducing manual work by 75%",
        "Collaborated with product teams to integrate ML features",
      ],
    },
    {
      role: "Junior Data Analyst",
      company: "Data Insights Group",
      location: "Boston, MA",
      period: "Aug 2019 - May 2021",
      description: "Focused on data analysis and visualization",
      achievements: [
        "Performed exploratory data analysis on large datasets",
        "Created interactive dashboards using Tableau and Power BI",
        "Conducted A/B tests for product optimization",
        "Supported senior data scientists on ML projects",
      ],
    },
  ];

  const education = [
    {
      degree: "M.Sc. in Data Science",
      institution: "University of Technology",
      period: "2017 - 2019",
      details: "Specialization in Machine Learning and Statistical Computing",
    },
    {
      degree: "B.Sc. in Computer Science",
      institution: "State University",
      period: "2013 - 2017",
      details: "Minor in Mathematics and Statistics",
    },
  ];

  const certifications = [
    "AWS Certified Machine Learning - Specialty",
    "TensorFlow Developer Certificate",
    "Deep Learning Specialization - Coursera",
    "Advanced Data Science Professional Certificate",
  ];

  const projects = [
    {
      title: "Healthcare Diagnosis Assistant",
      category: "Deep Learning",
      description:
        "Developed a convolutional neural network for medical image classification, assisting radiologists in early disease detection with 96% accuracy across 10 disease categories.",
      impact: "30% reduction in diagnosis time, deployed in 5 hospitals",
      technologies: ["PyTorch", "ResNet50", "FastAPI", "Docker", "PostgreSQL"],
      metrics: ["96% Accuracy", "30K+ Images Processed", "5 Hospitals"],
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Financial Fraud Detection System",
      category: "Anomaly Detection",
      description:
        "Built real-time fraud detection system using ensemble methods and autoencoders, processing millions of transactions daily with sub-100ms latency.",
      impact: "$2M+ in prevented fraud losses annually",
      technologies: ["Python", "Isolation Forest", "LSTM", "Kafka", "Redis"],
      metrics: ["99.2% Detection Rate", "0.1% False Positive", "5M Trans/Day"],
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "Conversational AI Chatbot",
      category: "Natural Language Processing",
      description:
        "Created intelligent chatbot using transformer architecture for customer service automation, handling multi-turn conversations with context awareness.",
      impact: "70% reduction in support tickets, 24/7 availability",
      technologies: ["BERT", "GPT-3", "Hugging Face", "Flask", "MongoDB"],
      metrics: ["85% Resolution Rate", "10K Users/Month", "4.5/5 Rating"],
      gradient: "from-orange-500 to-amber-500",
    },
    {
      title: "Supply Chain Optimization",
      category: "Predictive Analytics",
      description:
        "Developed demand forecasting and inventory optimization models using time series analysis and reinforcement learning to minimize costs and maximize efficiency.",
      impact: "25% cost reduction, improved delivery times by 40%",
      technologies: ["Prophet", "ARIMA", "XGBoost", "Ray", "Apache Airflow"],
      metrics: ["25% Cost Savings", "40% Faster Delivery", "15 Warehouses"],
      gradient: "from-cyan-500 to-blue-500",
    },
    {
      title: "Personalized Content Recommender",
      category: "Recommendation Systems",
      description:
        "Implemented hybrid recommendation engine combining collaborative filtering, content-based methods, and deep learning for personalized user experience.",
      impact: "45% increase in user engagement and session duration",
      technologies: [
        "Matrix Factorization",
        "Neural CF",
        "Elasticsearch",
        "Spark",
      ],
      metrics: ["45% Engagement Boost", "2M+ Users", "Sub-50ms Latency"],
      gradient: "from-teal-500 to-cyan-500",
    },
    {
      title: "Climate Change Impact Analysis",
      category: "Data Analysis",
      description:
        "Analyzed 50+ years of climate data using statistical methods and ML models to predict environmental trends and assess regional impacts.",
      impact: "Published findings used by 3 environmental agencies",
      technologies: [
        "R",
        "Python",
        "Time Series",
        "Geospatial Analysis",
        "Plotly",
      ],
      metrics: ["50+ Years Data", "100+ Variables", "3 Publications"],
      gradient: "from-emerald-500 to-green-500",
    },
  ];

  const publications = [
    {
      title:
        "Advanced Neural Networks for Time Series Forecasting in Financial Markets",
      journal: "Journal of Machine Learning Research",
      year: "2024",
      link: "#",
    },
    {
      title: "Explainable AI in Healthcare: A Comprehensive Study",
      journal: "IEEE Transactions on Medical Imaging",
      year: "2023",
      link: "#",
    },
    {
      title: "Scalable Anomaly Detection in Distributed Systems",
      journal: "International Conference on Data Science",
      year: "2023",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-slate-900/95 backdrop-blur-md shadow-lg shadow-cyan-500/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-2 text-xl font-bold hover:opacity-80 transition-opacity"
            >
              <Brain className="w-7 h-7 text-cyan-400" />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Omar Tood
              </span>
            </button>
            <div className="hidden md:flex gap-6">
              {[
                "home",
                "about",
                "experience",
                "bootcamp",
                "skills",
                "projects",
                "publications",
                "contact",
              ].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-all duration-300 hover:text-cyan-400 relative ${
                    activeSection === section
                      ? "text-cyan-400"
                      : "text-gray-300"
                  }`}
                >
                  {section}
                  {activeSection === section && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-cyan-400"></span>
                  )}
                </button>
              ))}
            </div>
            <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300">
              <Download className="w-4 h-4" />
              Resume
            </button>
          </div>
        </div>
      </nav>

      <section
        id="home"
        className="min-h-screen flex items-center relative overflow-hidden pt-20"
      >
        <div className="absolute inset-0 bg-slate-950">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]"></div>
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-400/10 border border-cyan-400/20 rounded-full text-sm text-cyan-400">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                Available for new opportunities
              </div>

              <div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight">
                  Omar Tood
                </h1>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-1 w-12 bg-gradient-to-r from-cyan-400 to-blue-500"></div>
                  <p className="text-2xl md:text-3xl font-medium text-cyan-400">
                    AI Engineer
                  </p>
                </div>
              </div>

              <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl">
                Specializing in machine learning, predictive analytics, and
                AI-driven solutions. I transform complex data into strategic
                insights that drive measurable business impact.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="group px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 flex items-center gap-2"
                >
                  View My Work
                  <ChevronDown className="w-4 h-4 rotate-[-90deg] group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-6 py-3 border border-slate-700 hover:border-cyan-400/50 rounded-lg font-medium hover:bg-slate-800/50 transition-all duration-300"
                >
                  Get in Touch
                </button>
                <button className="px-6 py-3 border border-slate-700 hover:border-cyan-400/50 rounded-lg font-medium hover:bg-slate-800/50 transition-all duration-300 flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Resume
                </button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <a
                  href="https://github.com"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:omar.tood@email.com"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="relative lg:block hidden">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-2xl"></div>
                <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8">
                  <div className="flex items-center justify-center mb-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl blur-xl opacity-50"></div>
                      <div className="relative w-64 h-64 rounded-2xl overflow-hidden border-4 border-slate-800 shadow-2xl">
                        <img
                          src="/src/images/image.jpg"
                          alt="Omar Tood"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                      <div className="text-2xl font-bold text-cyan-400 mb-1">
                        5+
                      </div>
                      <div className="text-xs text-gray-400">Years Exp.</div>
                    </div>
                    <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                      <div className="text-2xl font-bold text-cyan-400 mb-1">
                        50+
                      </div>
                      <div className="text-xs text-gray-400">ML Models</div>
                    </div>
                    <div className="text-center p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                      <div className="text-2xl font-bold text-cyan-400 mb-1">
                        30+
                      </div>
                      <div className="text-xs text-gray-400">Projects</div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                      <span>Machine Learning & Deep Learning</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span>Predictive Analytics & Forecasting</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                      <span>Natural Language Processing</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:hidden flex justify-center mt-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-xl"></div>
                <div className="relative w-48 h-48 rounded-2xl overflow-hidden border-4 border-slate-800 shadow-2xl">
                  <img
                    src="/src/images/image.jpg"
                    alt="Omar Tood"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
            <button
              onClick={() => scrollToSection("about")}
              className="flex flex-col items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <span className="text-xs uppercase tracking-wider">
                Scroll to explore
              </span>
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <section id="about" className="py-32 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate AI Engineer with over 5 years of experience in
                developing cutting-edge machine learning solutions that drive
                business value and solve complex real-world problems. My
                expertise spans across multiple domains including healthcare,
                finance, e-commerce, and technology.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                With a strong foundation in statistical analysis, deep learning,
                and big data technologies, I specialize in building scalable ML
                pipelines, predictive models, and intelligent systems that
                transform raw data into strategic insights. I'm particularly
                interested in explainable AI, neural architecture search, and
                ethical AI development.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My approach combines rigorous mathematical principles with
                practical engineering to deliver production-ready solutions that
                exceed expectations. I believe in continuous learning and
                staying at the forefront of technological advancements in the
                rapidly evolving field of data science.
              </p>

              <div className="pt-6">
                <h3 className="text-2xl font-bold mb-6 text-cyan-400 flex items-center gap-2">
                  <GraduationCap className="w-6 h-6" />
                  Education
                </h3>
                <div className="space-y-6">
                  {education.map((edu, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-cyan-400"
                    >
                      <h4 className="text-xl font-bold mb-2">{edu.degree}</h4>
                      <p className="text-cyan-400 mb-2">{edu.institution}</p>
                      <p className="text-gray-400 text-sm mb-2">{edu.period}</p>
                      <p className="text-gray-300">{edu.details}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <h3 className="text-2xl font-bold mb-6 text-cyan-400 flex items-center gap-2">
                  <Award className="w-6 h-6" />
                  Certifications
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-800/30 p-4 rounded-lg border border-slate-700 hover:border-cyan-400/50 transition-colors"
                    >
                      <p className="text-gray-300">{cert}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700">
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Quick Stats
                </h3>
                <div className="space-y-6">
                  {[
                    { icon: Briefcase, label: "Years Experience", value: "5+" },
                    { icon: Brain, label: "ML Models Built", value: "50+" },
                    {
                      icon: Database,
                      label: "Datasets Analyzed",
                      value: "100+",
                    },
                    {
                      icon: TrendingUp,
                      label: "Avg Model Accuracy",
                      value: "93%",
                    },
                    { icon: Code, label: "Projects Delivered", value: "30+" },
                    { icon: BookOpen, label: "Publications", value: "3" },
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-lg"
                    >
                      <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-cyan-400">
                          {stat.value}
                        </div>
                        <div className="text-sm text-gray-400">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <div className="relative">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-cyan-400"></div>
            {experience.map((exp, idx) => (
              <div
                key={idx}
                className={`mb-12 flex flex-col md:flex-row gap-6 ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="md:w-1/2"></div>
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-cyan-400 rounded-full -ml-[7px] md:-ml-[7px] shadow-lg shadow-cyan-400/50"></div>
                <div className="md:w-1/2 bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-cyan-400 mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-xl font-semibold text-gray-200 mb-2">
                        {exp.company}
                      </p>
                    </div>
                    <Briefcase className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-4">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="text-gray-400 flex gap-2">
                        <span className="text-cyan-400 mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="bootcamp" className="py-32 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Data Science Bootcamp
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-400/10 border border-green-400/20 rounded-full text-sm text-green-400">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Active Program
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-white">
                  1-Month Intensive Bootcamp
                </h3>

                <p className="text-xl text-cyan-400 font-semibold">
                  Data Science & Machine Learning
                </p>

                <p className="text-lg text-gray-300 leading-relaxed">
                  Successfully launched and delivered a comprehensive one-month
                  intensive bootcamp focused on practical data science and
                  machine learning skills. The program covers end-to-end ML
                  workflows, real-world projects, and industry best practices.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-cyan-400 mb-2">
                    500+
                  </div>
                  <div className="text-gray-400">Students Enrolled</div>
                </div>

                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
                      <Rocket className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-green-400 mb-2">
                    30+
                  </div>
                  <div className="text-gray-400">Active Projects</div>
                </div>

                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-orange-400 mb-2">
                    1
                  </div>
                  <div className="text-gray-400">Month Duration</div>
                </div>

                <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
                      <Target className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-purple-400 mb-2">
                    100%
                  </div>
                  <div className="text-gray-400">Hands-on Learning</div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <h4 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Key Highlights
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-gray-300">
                    <span className="text-cyan-400 mt-1">✓</span>
                    <span>
                      Intensive 1-month program covering ML fundamentals to
                      advanced topics
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-300">
                    <span className="text-cyan-400 mt-1">✓</span>
                    <span>
                      500+ students from diverse backgrounds joined the program
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-300">
                    <span className="text-cyan-400 mt-1">✓</span>
                    <span>
                      30+ students currently building real-world ML projects
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-300">
                    <span className="text-cyan-400 mt-1">✓</span>
                    <span>Practical, project-based learning approach</span>
                  </li>
                  <li className="flex items-start gap-3 text-gray-300">
                    <span className="text-cyan-400 mt-1">✓</span>
                    <span>Industry-relevant tools and techniques</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all"></div>
                <div className="relative bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-full blur-3xl"></div>
                  <div className="relative">
                    <div className="aspect-video bg-slate-900/50 rounded-xl border-2 border-slate-700 overflow-hidden mb-4">
                      <img
                        src="/src/images/bootcamp-screenshot.jpg-1.png"
                        alt="Data Science Bootcamp - Main"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="aspect-video bg-slate-900/50 rounded-lg border border-slate-700 overflow-hidden hover:border-cyan-400/50 transition-all">
                        <img
                          src="/src/images/bootcamp-screenshot.jpg-2.png"
                          alt="Bootcamp Activity 2"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="aspect-video bg-slate-900/50 rounded-lg border border-slate-700 overflow-hidden hover:border-cyan-400/50 transition-all">
                        <img
                          src="/src/images/bootcamp-screenshot.jpg-3.png"
                          alt="Bootcamp Activity 3"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="aspect-video bg-slate-900/50 rounded-lg border border-slate-700 overflow-hidden hover:border-cyan-400/50 transition-all">
                        <img
                          src="/src/images/bootcamp-screenshot.jpg-4.png"
                          alt="Bootcamp Activity 4"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="aspect-video bg-slate-900/50 rounded-lg border border-slate-700 overflow-hidden hover:border-cyan-400/50 transition-all">
                        <img
                          src="/src/images/bootcamp-screenshot.jpg-5.png"
                          alt="Bootcamp Activity 5"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <p className="text-center text-sm text-gray-400">
                      Students actively participating in the bootcamp
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-400/30 rounded-xl p-6">
                <h4 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
                  <TrendingUpIcon className="w-5 h-5" />
                  Program Impact
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Completion Rate</span>
                    <span className="text-cyan-400 font-bold">High</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Student Satisfaction</span>
                    <span className="text-green-400 font-bold">Excellent</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Project Success</span>
                    <span className="text-purple-400 font-bold">
                      Outstanding
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {skillCategories.map((category, idx) => (
              <div
                key={idx}
                className="bg-slate-800/30 p-8 rounded-xl border border-slate-700"
              >
                <h3 className="text-2xl font-bold mb-6 text-cyan-400">
                  {category.title}
                </h3>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-200">
                          {skill.name}
                        </span>
                        <span className="text-cyan-400 font-bold text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2"
              >
                <div
                  className={`h-2 bg-gradient-to-r ${project.gradient}`}
                ></div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className="px-3 py-1 bg-cyan-400/10 text-cyan-400 rounded-full text-xs font-semibold border border-cyan-400/30">
                      {project.category}
                    </span>
                    <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  <div className="mb-4 p-3 bg-slate-900/50 rounded-lg border-l-4 border-green-400">
                    <p className="text-sm font-semibold text-green-400 mb-1">
                      Impact
                    </p>
                    <p className="text-gray-300 text-sm">{project.impact}</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-400 mb-2">
                      KEY METRICS
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.metrics.map((metric, metricIdx) => (
                        <span
                          key={metricIdx}
                          className="px-2 py-1 bg-slate-900/50 rounded text-xs text-gray-300 border border-slate-600"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 mb-2">
                      TECHNOLOGIES
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-2 py-1 bg-slate-700 rounded text-xs text-cyan-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="publications" className="py-32 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Publications & Research
          </h2>
          <div className="space-y-6">
            {publications.map((pub, idx) => (
              <div
                key={idx}
                className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-gray-100">
                      {pub.title}
                    </h3>
                    <p className="text-cyan-400 mb-2">{pub.journal}</p>
                    <p className="text-gray-400 text-sm">{pub.year}</p>
                  </div>
                  <a
                    href={pub.link}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-400/10 text-cyan-400 rounded-lg hover:bg-cyan-400/20 transition-colors border border-cyan-400/30"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Interested in collaborating or discussing data science
            opportunities? Let's talk!
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "omar.tood@email.com",
                href: "mailto:omar.tood@email.com",
              },
              {
                icon: Github,
                label: "GitHub",
                value: "github.com/omartood",
                href: "https://github.com",
              },
              {
                icon: Linkedin,
                label: "LinkedIn",
                value: "linkedin.com/in/omartood",
                href: "https://linkedin.com",
              },
            ].map((contact, idx) => (
              <a
                key={idx}
                href={contact.href}
                className="flex flex-col items-center gap-3 p-8 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-cyan-400/50 hover:bg-slate-800 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <contact.icon className="w-8 h-8 text-cyan-400" />
                <div>
                  <p className="text-sm text-gray-400 mb-1">{contact.label}</p>
                  <p className="font-semibold text-gray-200">{contact.value}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="pt-12 border-t border-slate-800">
            <p className="text-gray-400">
              © 2025 Omar Tood. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
