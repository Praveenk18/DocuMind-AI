import {
  FileText,
  MessageSquare,
  Upload,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 px-8 py-5">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <div className="rounded-lg bg-blue-600 p-2">
            <MessageSquare size={22} />
          </div>

          <h1 className="text-xl font-bold">
            DocuMind AI
          </h1>

          <span className="ml-2 text-sm text-slate-400">
            Chat with your documents
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <div className="mb-6 flex justify-center">
          <div className="rounded-2xl bg-blue-600/20 p-5 text-blue-400">
            <Sparkles size={40} />
          </div>
        </div>

        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
          Your documents.
          <span className="block text-blue-400">
            Your AI assistant.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
          Upload your PDF documents and ask questions in plain
          language. Get AI-powered answers backed by your
          document content.
        </p>

        <div className="mt-12 grid gap-5 text-left sm:grid-cols-3">
          <Feature
            icon={<Upload size={24} />}
            title="Upload PDFs"
            description="Upload your documents securely."
          />

          <Feature
            icon={<MessageSquare size={24} />}
            title="Ask questions"
            description="Chat naturally with your documents."
          />

          <Feature
            icon={<ShieldCheck size={24} />}
            title="Private access"
            description="Your documents are protected by authentication."
          />
        </div>

        <div className="mt-12 rounded-xl border border-slate-800 bg-slate-900 p-6">
          <FileText
            size={32}
            className="mx-auto text-blue-400"
          />

          <p className="mt-3 font-semibold">
            Your workspace is coming together
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Registration, login, document upload and AI chat
            will be connected next.
          </p>
        </div>
      </section>
    </main>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="mb-4 text-blue-400">
        {icon}
      </div>

      <h3 className="font-semibold">{title}</h3>

      <p className="mt-2 text-sm text-slate-400">
        {description}
      </p>
    </div>
  );
}