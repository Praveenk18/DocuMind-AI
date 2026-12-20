# DocuMind AI – Intelligent Document Q&A Platform

An AI-powered document intelligence platform that lets users upload PDF documents, ask questions in natural language, and receive context-aware answers with source references.

<p align="center">

[**Live Application**](https://docu-mind-ai-seven-iota.vercel.app) · [**GitHub Repository**](https://github.com/Praveenk18/DocuMind-AI) · [**Backend API**](https://documind-ai-api-c0y2.onrender.com/health)

</p>

---

## Overview

DocuMind AI is a full-stack application built using **Retrieval-Augmented Generation (RAG)**.

It transforms uploaded PDF documents into searchable knowledge sources. Users can register, log in, upload documents, and interact with their content through an AI-powered chat interface.

The application uses Google Gemini for embedding generation and answer generation, with semantic retrieval implemented using cosine similarity.

## Screenshots

<!-- Add your actual application screenshots here -->

| Dashboard | AI Document Chat |
|---|---|
| Add dashboard screenshot here | Add AI chat screenshot here |

## Key Features

- **User Authentication:** Registration and login using JWT authentication and bcrypt password hashing.
- **PDF Upload:** Upload PDF documents with file validation.
- **Text Extraction:** Automatically extract and process PDF content.
- **Text Chunking:** Divide extracted content into overlapping text chunks.
- **Embedding Generation:** Generate document embeddings using Google Gemini.
- **Semantic Search:** Retrieve relevant document chunks using cosine similarity.
- **AI Question Answering:** Generate context-grounded answers using Gemini.
- **Source References:** Include source chunk references in AI responses.
- **Document Management:** View and delete uploaded documents.
- **User Data Isolation:** Restrict document access based on authenticated user ownership.
- **Responsive Interface:** Manage documents and interact with AI through a Next.js dashboard.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js 16, React, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js, TypeScript |
| Authentication | JWT, bcrypt |
| Database | TiDB Cloud (MySQL compatible), MySQL2 |
| AI Models | Google Gemini |
| Embeddings | gemini-embedding-001 |
| Chat Model | gemini-3.5-flash-lite |
| PDF Processing | pdf-parse |
| File Upload | Multer |
| Deployment | Vercel, Render, TiDB Cloud |

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C[Express REST API]
    C --> D[JWT Authentication]
    C --> E[PDF Processing]
    E --> F[Text Extraction]
    F --> G[Text Chunking]
    G --> H[Gemini Embeddings]
    H --> I[(TiDB Cloud)]
    C --> J[Semantic Retrieval]
    I --> J
    J --> K[Top 3 Relevant Chunks]
    K --> L[Gemini Chat Model]
    L --> M[Answer with Source References]
    M --> B
```

## Retrieval-Augmented Generation Workflow

The application follows these steps to process documents and answer questions.

### Document Ingestion

1. User uploads a PDF document.
2. Backend validates and stores the uploaded file.
3. PDF text is extracted using `pdf-parse`.
4. Extracted text is divided into overlapping chunks.
5. Google Gemini generates embeddings for each chunk.
6. Extracted chunks and their embeddings are stored in the database.

### Question Answering

1. User submits a question about an uploaded document.
2. The question is converted into an embedding.
3. Backend calculates cosine similarity against the document's stored embeddings.
4. The top three relevant chunks are retrieved.
5. Retrieved content is provided as context to the Gemini chat model.
6. Gemini generates an answer based on the supplied context.
7. The response includes source chunk references.

## AI Implementation Details

| Component | Implementation |
|---|---|
| Chunk size | Approximately 1,000 characters |
| Chunk overlap | Approximately 200 characters |
| Embedding dimensions | 768 |
| Similarity algorithm | Cosine similarity |
| Retrieval strategy | Top 3 relevant chunks |
| Embedding model | gemini-embedding-001 |
| Chat model | gemini-3.5-flash-lite |
| Embedding storage | JSON arrays in MySQL-compatible database |

The AI prompt instructs the model to answer using retrieved document context and avoid unsupported information.

When relevant information is unavailable, the application is designed to return:

`I couldn't find the answer in the uploaded document.`

## Live Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | TiDB Cloud |

**Live links:**

- Application: https://docu-mind-ai-seven-iota.vercel.app
- Backend health check: https://documind-ai-api-c0y2.onrender.com/health
- GitHub: https://github.com/Praveenk18/DocuMind-AI

> **Deployment note:** The current backend stores uploaded PDFs on the Render filesystem. Render's free-service filesystem is ephemeral, so uploaded files may not survive restarts or redeployments. Persistent object storage is a planned improvement.

## Getting Started

### Prerequisites

Install the following:

- Node.js 20 or later
- npm
- MySQL 8 or a compatible MySQL database
- Google Gemini API key

Generate a Gemini API key through [Google AI Studio](https://aistudio.google.com/apikey).

### 1. Clone the Repository

```bash
git clone https://github.com/Praveenk18/DocuMind-AI.git
cd DocuMind-AI
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create the backend environment file:

```powershell
Copy-Item .env.example .env
```

Configure the required environment variables in `backend/.env`:

```env
PORT=5000

JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d

GEMINI_API_KEY=your_gemini_api_key
GEMINI_CHAT_MODEL=gemini-3.5-flash-lite
GEMINI_EMBEDDING_MODEL=gemini-embedding-001

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_database_password
DB_NAME=document_ai
```

Use the appropriate database host, port, username, and password for your local database.

### 3. Database Setup

Create the application database:

```sql
CREATE DATABASE document_ai
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Create the application tables using the database schema corresponding to the backend source code:

- `users` – user accounts and password hashes.
- `documents` – document metadata and ownership.
- `document_chunks` – extracted text and JSON embeddings.

Ensure the required foreign keys are configured between these tables.

### 4. Start the Backend

From the `backend` directory:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

Health check:

`http://localhost:5000/health`

### 5. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
```

Create the frontend environment file:

```powershell
Copy-Item .env.example .env.local
```

Configure:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/documents/upload` | Upload a PDF document |
| GET | `/api/documents` | Retrieve user's documents |
| DELETE | `/api/documents/:documentId` | Delete a document |
| POST | `/api/chat/:documentId` | Ask questions about a document |

Protected endpoints require JWT authentication.

## Security and Privacy

- Passwords are hashed using bcrypt.
- JWT authentication protects private API endpoints.
- Document ownership is validated before accessing or deleting documents.
- Parameterized SQL queries help prevent SQL injection.
- PDF uploads are restricted by file type and size.
- API keys and database credentials are managed through environment variables.
- Environment files and uploaded files are excluded from Git.

**AI data handling:** Uploaded document content is sent to Google's Gemini API for embedding generation and answer generation. Review Google's applicable data usage and privacy terms before uploading confidential documents.

Uploaded documents are treated as untrusted input. Prompt instructions attempt to prevent document content from overriding the intended AI behavior, but this does not guarantee complete protection against prompt injection.

## Technical Decisions and Trade-offs

### Embedding Storage

Embeddings are stored as JSON arrays in the MySQL-compatible database. Cosine similarity is calculated in the Node.js backend.

This keeps the implementation straightforward for small datasets, but a dedicated vector database or vector index would be more suitable for larger collections.

### PDF Processing

The application uses `pdf-parse` for text extraction. Scanned documents, complex tables, and unusual layouts may require additional processing.

### Retrieval Strategy

The current implementation retrieves the top three chunks based on cosine similarity. Questions requiring information across many document sections may need an improved retrieval strategy.

### Processing Architecture

PDF extraction and embedding generation currently run synchronously during upload. Background processing and job queues would improve scalability for larger documents.

## Testing

The following flows have been manually tested:

- User registration and login.
- JWT authentication.
- PDF upload and text extraction.
- Chunk creation and embedding generation.
- Semantic retrieval.
- AI-generated answers with source references.
- Document listing and deletion.
- User-specific document access.
- Backend production build.
- Frontend production build.
- Deployed application registration, login, upload, and AI chat.

## Future Improvements

- Persistent cloud object storage for uploaded documents.
- Document version management.
- Page-level source citations.
- Similarity thresholds for improved retrieval accuracy.
- OCR support for scanned PDFs.
- Background document processing.
- Automated unit and integration tests.
- Dedicated vector database integration.
- Improved prompt-injection defenses and adversarial testing.
- Document processing progress indicators and retry handling.

---

## Author

**Praveen Kumar**

Software Developer | Full Stack Development | AI-Powered Applications

[GitHub](https://github.com/Praveenk18)

---

*DocuMind AI – Making document understanding smarter with AI.*