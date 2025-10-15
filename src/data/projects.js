export const projects = [
  {
    id: "highlight-extractor",
    name: "Highlight Extractor",
    tagline: "Automated highlight reel generation tool",
    description: "Built a micro-service pipeline that detects sports highlights with YOLO v8, trims 10-second pre-roll clips with FFmpeg, and auto-assembles them into a share-ready reel—everything coordinated through RabbitMQ and delivered in minutes with zero manual editing.",
    tech: ["Python", "FastAPI", "YOLO v8", "OpenCV", "FFmpeg", "RabbitMQ", "MinIO", "Docker"],
    featured: true,
    githubUrl: "https://github.com/Emanafi/highlight-extractor",
    demoUrl: null
  },
  {
    id: "conference-chatbot",
    name: "Conference Q&A Chatbot",
    tagline: "RAG-based conference assistant with live updates",
    description: "Built a GPT-powered assistant that answers attendee questions about speakers, schedule, and logistics, auto-refreshing its knowledge from a linked Google Sheet via a Retrieval-Augmented Generation backend. Shipped a responsive web UI with real-time streaming replies, multilingual support, and zero-touch content updates.",
    tech: ["React", "TypeScript", "Material UI", "Python", "Flask", "OpenAI GPT-3", "RAG", "Google Sheets API", "Docker"],
    featured: true,
    githubUrl: {
      frontend: "https://github.com/Emanafi/Conference-Assistant-frontend",
      backend: "https://github.com/Emanafi/Conference-Assistant-backend"
    },
    demoUrl: null
  }
];

