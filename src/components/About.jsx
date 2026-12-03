export default function About() {
    return (
        <section id="about" className="max-w-5xl mx-auto mt-16">
            <h1 className="text-3xl font-bold mb-4">Hi, I'm Gopakumar G</h1>
            <p className="text-1xl text-accent font-bold mb-4">Backend Developer</p>
            <p className="text-1xl text-accent font-bold mb-4">Java | Node.js | Python</p>
            <p className="text-1xl text-accent font-bold mb-4">Date of Birth: February 2000</p>
            <h2 className="text-2xl font-bold mb-6">About Me</h2>

            <div className="card mb-4">
                <ul className="text-sm text-muted flex gap-2">
                    Backend Developer with 2.5+ years of professional experience building production REST APIs, distributed services, and internal
                    platforms in Node.js/TypeScript and Java/Spring Boot — including MOM-BENCHMARK, a live hospital benchmarking platform used
                    across Europe, plus Spring Boot systems for news analytics and medical camp registration. Since 2024, has continued deepening
                    enterprise Java expertise through a production-style microservices platform covering API gateways, service discovery, JWT-based
                    authentication, and role-based authorization. Comfortable across the full backend stack (REST APIs, relational and in-memory
                    databases, Docker, event-driven patterns) with a consistent focus on clean architecture and separation of concerns. Recently built an
                    end-to-end Retrieval-Augmented Generation (RAG) application in Python (FastAPI, Gemini API) that answers questions over
                    uploaded documents with cited sources, extending a backend-focused skill set into LLM-powered features.
                </ul>
            </div>
        </section>
    );
}