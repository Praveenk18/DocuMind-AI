"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import {
  FileText,
  MessageSquare,
  Upload,
  LogOut,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  const [documents, setDocuments] = useState<
    {
      id: number;
      original_name: string;
      file_size: number;
      status: string;
      created_at: string;
    }[]
  >([]);
  const [selectedDocumentId, setSelectedDocumentId] = useState<number | null>(null);
  const [question, setQuestion] = useState("");
  const [chatMessages, setChatMessages] = useState<
    {
      question: string;
      answer: string;
      sources?: {
        chunkIndex: number;
        similarity: number;
        content: string;
      }[];
    }[]
  >([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/auth");
    } else {
      loadDocuments();
      setChecking(false);
    }
  }, [router]);

  async function handleDeleteDocument(documentId: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document permanently?"
    );

    if (!confirmed) return;

    const token = localStorage.getItem("token");

    try {
      await apiRequest(`/documents/${documentId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDocuments((previous) =>
        previous.filter((document) => document.id !== documentId)
      );

      if (selectedDocumentId === documentId) {
        setSelectedDocumentId(null);
        setChatMessages([]);
      }

      setUploadMessage("Document deleted successfully.");
    } catch (error) {
      setUploadMessage(
        error instanceof Error
          ? error.message
          : "Failed to delete document"
      );
    }
  }

  async function loadDocuments() {
    try {
      const token = localStorage.getItem("token");

      const result = await apiRequest("/documents", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDocuments(result.documents);
    } catch (error) {
      console.error("Failed to load documents:", error);
    }
  }

  async function handleUpload() {
    if (!selectedFile) {
      setUploadMessage("Please select a PDF file.");
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      setUploadMessage("Only PDF files are allowed.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/auth");
      return;
    }

    setUploading(true);
    setUploadMessage("");

    try {
      const formData = new FormData();
      formData.append("document", selectedFile);

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/documents/upload`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Upload failed");
      }

      setUploadMessage(
        `Successfully uploaded! Document ID: ${result.document.id}`
      );

      setSelectedFile(null);
      await loadDocuments();
    } catch (error) {
      setUploadMessage(
        error instanceof Error ? error.message : "Upload failed"
      );
    } finally {
      setUploading(false);
    }
  }

  async function handleSendQuestion() {
    if (!selectedDocumentId) {
      setChatError("Please select a document first.");
      return;
    }

    if (!question.trim()) {
      setChatError("Please enter a question.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/auth");
      return;
    }

    setChatLoading(true);
    setChatError("");

    try {
      const currentQuestion = question.trim();

      const result = await apiRequest(
        `/chat/${selectedDocumentId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            question: currentQuestion,
          }),
        }
      );

      setChatMessages((previous) => [
        ...previous,
        {
          question: currentQuestion,
          answer: result.answer,
          sources: result.sources,
        },
      ]);

      setQuestion("");
    } catch (error) {
      setChatError(
        error instanceof Error
          ? error.message
          : "Failed to generate answer"
      );
    } finally {
      setChatLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    router.replace("/auth");
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Loading dashboard...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
        <div className="flex items-center gap-3">
          <MessageSquare className="text-blue-400" />
          <h1 className="text-xl font-bold">DocuMind AI</h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
        >
          <LogOut size={16} />
          Logout
        </button>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-3xl font-bold">Your Dashboard</h2>

        <p className="mt-2 text-slate-400">
          Manage your documents and start chatting with AI.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-8">
            <Upload size={32} className="text-blue-400" />

            <h3 className="mt-5 text-xl font-semibold">
              Upload documents
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Upload PDF files to start building your knowledge base.
            </p>

            <div className="mt-6 space-y-4">
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) =>
                  setSelectedFile(e.target.files?.[0] || null)
                }
                className="block w-full text-sm text-slate-400 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white"
              />

              {selectedFile && (
                <p className="text-sm text-slate-300">
                  Selected: {selectedFile.name}
                </p>
              )}

              <button
                onClick={handleUpload}
                disabled={uploading || !selectedFile}
                className="w-full rounded-lg bg-blue-600 py-3 font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploading ? "Uploading..." : "Upload PDF"}
              </button>

              {uploadMessage && (
                <p className="text-sm text-blue-300">
                  {uploadMessage}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900 p-8">
            <FileText size={32} className="text-blue-400" />

            <h3 className="mt-5 text-xl font-semibold">
              My documents
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              View your uploaded documents and their processing status.
            </p>

            <div className="mt-6 space-y-3">
              {documents.length === 0 ? (
                <p className="text-sm text-slate-400">
                  No documents uploaded yet.
                </p>
              ) : (
                documents.map((document) => (
                  <div
                    key={document.id}
                    className="rounded-lg border border-slate-700 bg-slate-950 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="shrink-0 text-blue-400" />

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">
                          {document.original_name}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {(document.file_size / 1024).toFixed(1)} KB
                        </p>
                      </div>

                      <span className="text-xs text-green-400">
                        {document.status}
                      </span>
                      <button
                        onClick={() => setSelectedDocumentId(document.id)}
                        disabled={document.status !== "completed"}
                        className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold hover:bg-blue-500 disabled:opacity-40"
                      >
                        {selectedDocumentId === document.id
                          ? "Selected"
                          : "Chat"}
                      </button>
                      <button
                        onClick={() => handleDeleteDocument(document.id)}
                        className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold hover:bg-red-500"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
      <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center gap-3">
          <MessageSquare className="text-blue-400" size={26} />

          <div>
            <h3 className="text-xl font-semibold">
              Chat with your documents
            </h3>

            <p className="text-sm text-slate-400">
              Ask questions and get answers based on your PDFs.
            </p>
          </div>
        </div>

        <div className="mt-6">
          {selectedDocumentId ? (
            <p className="text-sm text-green-400">
              Selected document ID: {selectedDocumentId}
            </p>
          ) : (
            <p className="text-sm text-yellow-400">
              Select a document using its Chat button first.
            </p>
          )}
        </div>

        <div className="mt-6 space-y-4">
          {chatMessages.map((message, index) => (
            <div key={index} className="space-y-3">
              <div className="rounded-lg bg-blue-600/20 p-4">
                <p className="text-xs font-semibold text-blue-400">
                  YOU
                </p>
                <p className="mt-2">{message.question}</p>
              </div>

              <div className="rounded-lg bg-slate-950 p-4">
                <p className="text-xs font-semibold text-green-400">
                  AI ASSISTANT
                </p>

                <p className="mt-2 whitespace-pre-wrap text-sm leading-7">
                  {message.answer}
                </p>

                {message.sources && (
                  <div className="mt-4 border-t border-slate-700 pt-3">
                    <p className="mb-2 text-xs font-semibold text-slate-400">
                      SOURCES
                    </p>

                    {message.sources.map((source, sourceIndex) => (
                      <div
                        key={sourceIndex}
                        className="mb-2 rounded-lg bg-slate-900 p-3"
                      >
                        <p className="text-xs text-blue-400">
                          Chunk {source.chunkIndex} · Similarity:{" "}
                          {source.similarity}
                        </p>

                        <p className="mt-2 text-xs text-slate-400">
                          {source.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {chatError && (
          <p className="mt-4 text-sm text-red-400">
            {chatError}
          </p>
        )}

        <form
          className="mt-6 flex gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            handleSendQuestion();
          }}
        >
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask something about your document..."
            className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            disabled={chatLoading || !selectedDocumentId}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-500 disabled:opacity-50"
          >
            {chatLoading ? "Thinking..." : "Ask AI"}
          </button>
        </form>
      </div>
    </main>
  );
}