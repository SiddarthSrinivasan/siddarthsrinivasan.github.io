// Add your personal excerpt to bio. Blank lines create separate paragraphs.
const profile = {
  name: "Siddarth Srinivasan",
  intro: "Hi, welcome to my website! I build data systems that help investment teams work more efficiently, with experience ranging from real-time data pipelines and cloud resiliency to machine learning and anomaly detection. I enjoy solving complex problems, exploring new technologies, and continuously growing as an engineer.",
  photo: "./portrait.jpg",
  aboutPhoto: {
    src: "./images/siddarth-djing.jpg",
    alt: "Siddarth DJing at a mixing console",
    width: 853,
    height: 1280,
  },
  bio: `My name is Siddarth and I’m from the greater Philadelphia area. I started my career as a Database Administrator at Temple while earning my degree in Data Science. I graduated in 2023 and joined Vanguard as a Software Engineer in the Technology Leadership Rotational Program where I got experience in 3 different roles involving investment-related data systems.

Outside of my professional experience, I am an aspiring coffee enthusiast, love to travel, and am a huge foodie. I also recently picked up DJing as a hobby!`,
  resume: "./siddarth-srinivasan-resume.pdf",
  skills: [
    {
      title: "Data engineering",
      icon: "flow",
      description: "Streaming, transformation, and cross-cloud replication.",
      technologies: ["Python", "SQL", "AWS Glue", "Amazon Kinesis", "Amazon SQS", "PySpark", "Apache Flink"],
      projectId: "streaming",
    },
    {
      title: "Cloud & reliability",
      icon: "cloud",
      description: "Recovery architecture, automation, and application observability.",
      technologies: ["Amazon S3", "AWS Lambda", "Microsoft Azure", "Amazon CloudWatch", "OpenTelemetry", "Docker"],
      projectId: "recovery",
    },
    {
      title: "Machine learning & AI",
      icon: "model",
      description: "Retrieval-augmented generation and anomaly detection.",
      technologies: ["Amazon SageMaker", "ChromaDB", "OpenAI", "pandas", "NumPy", "scikit-learn", "Matplotlib"],
      projectId: "retrieval",
    },
    {
      title: "Software & databases",
      icon: "code",
      description: "Web development, database administration, and scripting.",
      technologies: ["JavaScript", "React", "Node.js", "Java", "C++", "Oracle", "Bash", "Git"],
      projectId: "rideshare",
    },
  ],
  // Optional caseStudy fields on each project: challenge, role, approach, outcome.
  // Use plain text for each field. Separate paragraphs with blank lines.
  projects: [
    {
      id: "streaming",
      icon: "flow",
      title: "Real Time Investment Data Pipeline",
      context: "The Vanguard Group",
      featured: true,
      architectureIcons: [
        { name: "Amazon Kinesis", file: "kinesis" },
        { name: "AWS Lambda", file: "lambda" },
        { name: "AWS Glue", file: "glue" },
        { name: "Amazon S3", file: "s3" },
        { name: "Amazon DynamoDB", file: "dynamodb" },
        { name: "AWS AppSync", file: "appsync" },
      ],
      description: "Built and supported critical pipelines that deliver investment data to portfolio managers for trading decisions.",
      technologies: [
        "AWS Lambda", "Amazon SNS", "Amazon SQS", "Amazon S3", "AWS AppSync",
        "Amazon Kinesis", "AWS Glue", "Amazon DynamoDB", "Amazon RDS", "Amazon CloudWatch",
      ],
      languages: ["Python", "JavaScript", "Go"],
      dataTypes: ["Portfolio", "Benchmark", "Security", "Reference"],
    },
    {
      id: "recovery",
      icon: "cloud",
      title: "Cyber Resiliency Initiative",
      context: "The Vanguard Group",
      description: "Engineered pipelines to replicate critical investment data across AWS and Microsoft Azure, so teams could still access it during a cyberattack or AWS outage.",
      technologies: ["AWS Lambda", "Amazon Kinesis", "AWS Glue", "Amazon S3", "Microsoft Azure"],
      languages: ["Python"],
      dataTypes: ["Futures Baskets"],
      result: "Led to 100% of business-critical data covered",
    },
    {
      id: "retrieval",
      icon: "model",
      title: "RAG Chatbot",
      context: "The Vanguard Group",
      description: "Built a retrieval-augmented generation (RAG) chatbot that retrieves relevant document passages to ground its responses.",
      technologies: ["Amazon SageMaker", "OpenAI embedding models", "OpenAI LLMs", "ChromaDB", "Amazon S3"],
      languages: ["Python"],
      result: "Over 99% response accuracy",
    },
    {
      id: "anomaly",
      icon: "chart",
      title: "Data Anomaly Detection",
      context: "The Vanguard Group",
      description: "Explored random forest modeling to detect anomalies in investment holdings data.",
      technologies: ["Amazon S3", "AWS Lambda", "Amazon SageMaker", "Random forest modeling"],
      languages: ["Python"],
      result: "700+ hours of manual work saved",
    },
    {
      id: "rideshare",
      icon: "code",
      title: "Ride-Sharing Application",
      context: "The Vanguard Group · Internship",
      description: "Developed a ride-sharing web application with Amazon S3 integration.",
      technologies: ["React", "Amazon S3", "HTML", "CSS"],
      languages: ["Python", "JavaScript"],
    },
    {
      id: "uipath",
      icon: "flow",
      title: "Mainframe Automation with UiPath",
      context: "The Vanguard Group · Internship",
      description: "Automated two mainframe business processes with UiPath to reduce processing time and manual work.",
      technologies: ["UiPath"],
      languages: ["C#"],
      result: "92% less processing time · 100+ hours saved annually",
    },
  ],
  organizationLogos: {
    temple: { src: "./images/organizations/temple.svg", width: 84, height: 95 },
    vanguard: { src: "./images/organizations/vanguard-v.svg", width: 22, height: 22 },
  },
  experience: [
    {
      title: "The Vanguard Group · Data Engineer",
      logo: "vanguard",
      date: "Aug 2023 to present",
      bullets: [
        "Built cloud data pipelines and applied machine learning to investment data.",
        "Built an observability architecture with AWS Lambda and OpenTelemetry to improve logging and trace visibility.",
        "Facilitated daily stand-ups and streamlined Scrum practices to improve project planning and team coordination.",
      ],
    },
    {
      title: "The Vanguard Group · Software Engineer Intern",
      logo: "vanguard",
      date: "May to Jul 2022",
      bullets: [
        "Automated two mainframe processes with UiPath, cutting processing time by 92% and saving 100+ hours annually.",
        "Used Agile practices to support team discussions, decision-making, and conflict resolution.",
      ],
    },
    {
      title: "Temple University · Database Administrator",
      logo: "temple",
      date: "Aug 2020 to May 2023",
      bullets: [
        "Performed ETL on Oracle databases and wrote complex queries in SQL Developer.",
        "Automated Apache Tomcat upgrades and production health checks with Bash.",
        "Updated HTML on client-facing department pages to keep information current.",
      ],
    },
  ],
  accomplishments: [
    "Technology Leadership Program 2023 Cadre",
    "Mentored 50+ program peers and 75 interns on professional growth and collaboration.",
    "Delivered professional presentations to leadership program members and interns.",
  ],
  certifications: [
    "AWS Certified Cloud Practitioner",
    "Site Reliability Engineering Level 1",
  ],
  education: [
    {
      title: "Temple University",
      logo: "temple",
      description: "B.S. in Data Science · Certificate in Management Information Systems · May 2023",
      bullets: [
        "Selected coursework includes Database Systems, Data Structures, Machine Learning, Mathematical Statistics, and Probability Theory.",
      ],
    },
  ],
  about: "My background includes database administration at Temple University and building data pipelines, cloud recovery systems, and applied AI projects at The Vanguard Group.",
  contact: [
    { label: "(484) 716-2619", url: "tel:+14847162619" },
    { label: "Siddarth0514@gmail.com", url: "mailto:Siddarth0514@gmail.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/siddarth-g-srinivasan/" },
  ],
};
