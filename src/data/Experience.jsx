// data/experience.js
export const experience = [
  {
    role: "Software Engineer",
    company: "Simplogics Solutions",
    period: "2022 — 2024",
    summary: "Responsible for designing and maintaining server-side logic for the enterprise ecosystem.",
    bullets: [
      "Architected and implemented robust RESTful APIs using Java Spring Boot & Node js to support multi-platform applications.",
      "Designed and refactored MSSQL schemas and complex external queries for MOM-BENCHMARK, significantly reducing query latency",
      "Built scalable REST APIs and internal service-to-service communication patterns for MOM-BENCHMARK using Node.js and TypeScript, with a layered, separation-of-concerns approach",
    ],
  },
  {
    role: "BACKEND ENGINEERING DEPTH: JAVA / SPRING BOOT",
    company: "SELF-DIRECTED",
    period: "2024 — Present",
    summary: "To deepen enterprise Java backend patterns beyond professional Node.js work, built a production-style microservices platform covering API gateways, service discovery, and secure, stateless authentication — applying the same architectural principles used professionally.",
    bullets: [
      "Designed a microservices architecture with API Gateway, Eureka Server, Auth Service, User Service, and Product Service, each with an isolated database and independent deployability.",
      "Built a centralized Auth Service issuing JWT access and refresh tokens with refresh-token rotation, and gateway-centric authentication so downstream services never trust client-supplied identity.",
      "Enforced role-based authorization (ADMIN / CUSTOMER) with Spring Security method security, and containerized the full stack with Docker Compose"
    ]
  },
  {
    role: "AI / LLM ENGINEERING: RAG APPLICATIONS",
    company: "SELF-DIRECTED",
    period: "2026 — Present",
    summary: "To extend backend experience into LLM-powered features, built a Retrieval-Augmented Generation (RAG) application with the retrieval pipeline written by hand rather than hidden behind a framework — so every step is understood and measurable.",
    bullets: [
      `Built "Chat with PDF" (Python, FastAPI, Streamlit, Gemini API): upload a PDF, ask questions, and get answers grounded in the document, with cited source passages and similarity scores.`,
      "Implemented the retrieval pipeline from scratch — text extraction, overlapping chunking, batched embeddings, and cosine-similarity search — with a relevance threshold tuned from measured scores so unrelated questions are declined instead of guessed.",
      "Designed a modular FastAPI backend with Pydantic-validated endpoints and retries with exponential backoff for rate-limited LLM calls. Next: persistent vector storage with PostgreSQL + pgvector."
    ]
  }
];