import CurrentYear from "./components/CurrentYear";
import {
  BrainCircuit,
  FileText,
  MessageSquare,
  Upload,
  ShieldCheck,
  Sparkles,
  Search,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "PDF Document Upload",
    description:
      "Upload PDF files and automatically extract and process their content.",
  },
  {
    icon: MessageSquare,
    title: "AI-Powered Chat",
    description:
      "Ask questions in natural language and get answers based on your documents.",
  },
  {
    icon: Search,
    title: "Semantic Search",
    description:
      "Find relevant information using AI-generated vector embeddings.",
  },
  {
    icon: FileText,
    title: "Source Citations",
    description:
      "Understand where answers come from with references to relevant document chunks.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Access",
    description:
      "JWT authentication and user-specific document access.",
  },
  {
    icon: Zap,
    title: "Fast AI Responses",
    description:
      "Get context-aware responses powered by Google Gemini.",
  },
];

const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MySQL",
  "Google Gemini AI",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2">
              <BrainCircuit size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              DocuMind <span className="text-blue-400">AI</span>
            </span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="/auth"
              className="hidden rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:text-white sm:block"
            >
              Login
            </a>
            <a
              href="/auth"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold transition hover:bg-blue-500"
            >
              Get Started <ArrowRight size={16} />
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative px-6 pb-24 pt-24 lg:pt-32">
        <div className="absolute left-1/2 top-10 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            <Sparkles size={16} />
            AI-Powered Document Intelligence
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Chat with your documents.
            <span className="mt-2 block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Get answers instantly.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Turn your PDF documents into an intelligent knowledge
            base. Upload, ask questions, and receive AI-generated
            answers backed by relevant document sources.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="/auth"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
            >
              Start Exploring <ArrowRight size={18} />
            </a>

            <a
              href="https://docu-mind-ai-seven-iota.vercel.app/auth"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-7 py-4 font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
            >
              Live Application <ExternalLink size={17} />
            </a>
          </div>
        </div>

        {/* Product Preview */}
        <div className="mx-auto mt-20 max-w-4xl rounded-2xl border border-slate-800 bg-slate-900/80 p-3 shadow-2xl shadow-blue-950/30 sm:p-6">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <span className="ml-3 text-xs text-slate-500">
              DocuMind AI — Document Chat
            </span>
          </div>

          <div className="grid gap-5 py-6 sm:grid-cols-[1fr_2fr]">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold">
                <FileText className="text-blue-400" size={18} />
                My Documents
              </div>
              <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 p-3">
                <div className="flex items-center gap-2 text-sm">
                  <FileText size={16} className="text-blue-400" />
                  Research.pdf
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Ready to chat
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
              <div className="mb-5 flex items-center gap-2 text-sm font-semibold">
                <MessageSquare className="text-blue-400" size={18} />
                Ask your document
              </div>

              <div className="ml-auto max-w-[90%] rounded-xl bg-blue-600/20 p-3 text-sm text-slate-200">
                What are the main topics covered in this document?
              </div>

              <div className="mt-4 max-w-[95%] rounded-xl border border-slate-800 bg-slate-900 p-3 text-sm leading-6 text-slate-300">
                The document covers its key topics through several
                sections. Here is a summary based on the relevant
                document content.
                <div className="mt-3 flex items-center gap-2 text-xs text-cyan-400">
                  <CheckCircle2 size={14} />
                  Sources: Chunk 1, Chunk 3
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-slate-800 px-3 py-3 text-xs text-slate-500">
                Ask anything about your document...
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-800 bg-slate-900/40 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-400">
              Features
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Everything you need to understand your documents
            </h2>
            <p className="mt-5 leading-7 text-slate-400">
              A complete AI-powered workflow from PDF upload to
              intelligent answers.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-800 bg-slate-950 p-7 transition hover:-translate-y-1 hover:border-blue-500/50"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-400">
                    <Icon size={25} />
                  </div>
                  <h3 className="text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-400">
              How it works
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Three simple steps
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Upload your PDF",
                description: "Add your document to your private workspace.",
              },
              {
                number: "02",
                title: "AI processes content",
                description: "Text is extracted, divided into chunks and indexed using embeddings.",
              },
              {
                number: "03",
                title: "Ask and get answers",
                description: "Receive context-grounded answers with source references.",
              },
            ].map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-xl font-bold text-blue-400">
                  {step.number}
                </div>
                <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="border-y border-slate-800 bg-slate-900/40 px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-semibold uppercase tracking-widest text-blue-400">
            Technology
          </p>
          <h2 className="mt-4 text-3xl font-bold">
            Built with modern technologies
          </h2>
          <p className="mt-4 text-slate-400">
            A full-stack application combining modern web development
            with generative AI.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-700 bg-slate-950 px-5 py-3 text-sm font-medium text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-slate-900 p-10 text-center sm:p-16">
          <Sparkles className="mx-auto text-blue-400" size={36} />
          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
            Ready to chat with your documents?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
            Explore DocuMind AI and experience intelligent,
            document-based question answering.
          </p>
          <a
            href="/auth"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold transition hover:bg-blue-500"
          >
            Get Started <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <div>
            <p className="font-bold">
              DocuMind <span className="text-blue-400">AI</span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Intelligent document question answering.
            </p>
          </div>

          <div className="flex items-center gap-5 text-sm text-slate-400">
            <a
              href="https://github.com/Praveenk18/DocuMind-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Code2 size={17} /> GitHub
            </a>
            <a
              href="https://docu-mind-ai-seven-iota.vercel.app/auth"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition hover:text-white"
            >
              Live Demo <ExternalLink size={15} />
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-slate-600">
          © <CurrentYear /> DocuMind AI. Built as a full-stack AI project.
        </p>
      </footer>
    </main>
  );
}
