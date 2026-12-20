# DocuMind AI – Intelligent Document Q&A Platform

## Overview

DocuMind AI is a full-stack AI-powered document question-answering application built using Retrieval-Augmented Generation (RAG).

Users can register, log in, upload PDF documents, and ask questions about their uploaded content. The application retrieves relevant document chunks using vector embeddings and generates answers with source references.

## Features

- User registration and login with JWT authentication.
- Secure PDF document uploads.
- PDF text extraction and automatic chunking.
- Gemini-powered text embeddings.
- Semantic search using cosine similarity.
- AI-generated answers grounded in uploaded documents.
- Source chunk references for answers.
- User-specific document access.
- Document listing and deletion.
- Responsive dashboard interface.



## Technology Stack

### Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Lucide React

### Backend
- Node.js
- Express.js
- TypeScript
- JWT authentication
- bcrypt for password hashing
- Multer for file uploads

### Database
- MySQL 8
- mysql2

### AI and RAG
- Google Gemini API
- Gemini text embeddings (`gemini-embedding-001`)
- Gemini chat model (`gemini-3.5-flash-lite`)
- Cosine similarity for semantic retrieval
- PDF parsing using `pdf-parse`


## Architecture

The application follows a frontend-backend architecture.

1. **Frontend:** Next.js handles user authentication, PDF uploads, document management, and chat interactions.
2. **Backend API:** Express.js handles authentication, file uploads, document processing, retrieval, and AI responses.
3. **Database:** MySQL stores user accounts, document metadata, extracted text chunks, and their embeddings.
4. **AI service:** Google Gemini generates embeddings and answers questions using retrieved document content.

### RAG Workflow

1. User uploads a PDF document.
2. Backend extracts text from the PDF.
3. Extracted text is divided into overlapping chunks.
4. Gemini generates an embedding for each chunk.
5. Chunks and embeddings are stored in MySQL.
6. User submits a question.
7. Gemini generates an embedding for the question.
8. Backend calculates cosine similarity against stored chunk embeddings.
9. The most relevant chunks are selected and provided as context to Gemini.
10. Gemini generates an answer with source chunk references.


## Prerequisites

Install the following before running the application:

- Node.js 20 or later
- npm
- MySQL 8.0 or later
- Google Gemini API key

You can obtain a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).



## Environment Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd DocuMind-AI
```

### Backend configuration

Copy the example environment file:

```powershell
Copy-Item backend/.env.example backend/.env
```

Update `backend/.env` with your local MySQL credentials, a secure JWT secret, and your Gemini API key.

### Frontend configuration

Copy the frontend environment file:

```powershell
Copy-Item frontend/.env.example frontend/.env.local
```

The default API URL is:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```


## Database Setup

Start your MySQL server and create the application database:

```sql
CREATE DATABASE document_ai
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Create the following tables in the `document_ai` database:

1. `users` – stores user accounts and password hashes.
2. `documents` – stores uploaded document metadata and ownership.
3. `document_chunks` – stores extracted text chunks and JSON embeddings.

The foreign keys connect documents to users and chunks to documents. Cascading deletion ensures that deleting a document also deletes its associated chunks.

See the database schema in the project source code for the table definitions.




## Running the Application

Open two separate terminals from the project root.

### Terminal 1 – Backend

```bash
cd backend
npm install
npm run dev
```

The backend API runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/health`

### Terminal 2 – Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the application in your browser:

`http://localhost:3000`

Make sure MySQL is running and both environment files are configured before starting the application.



## AI and RAG Implementation

DocuMind AI uses Retrieval-Augmented Generation (RAG) to answer questions using uploaded PDF content.

### Embedding generation
- Document text is divided into chunks of approximately 1,000 characters.
- Chunks use an overlap of approximately 200 characters.
- Gemini generates 768-dimensional embeddings.
- Embeddings are stored as JSON arrays in MySQL.

### Semantic retrieval
- User questions are converted into embeddings.
- Cosine similarity measures the relevance between question and document chunk embeddings.
- The top three most relevant chunks are selected as context.

### Answer generation
- Retrieved chunks are passed to Gemini along with the user's question.
- The prompt instructs the model to answer using the supplied context.
- The model is instructed not to invent unsupported information.
- Answers include source chunk references to help users verify the information.


## Security and Privacy

The application includes the following security measures:

- Passwords are hashed using bcrypt before database storage.
- JWT authentication protects document and chat API endpoints.
- Document ownership is checked before accessing or deleting documents.
- SQL queries use parameterized statements to reduce SQL injection risks.
- Uploaded files are restricted to PDF format with a 10 MB size limit.
- Environment variables are used for API keys and database credentials.
- Uploaded files and environment files are excluded from Git.

### AI and document privacy

Uploaded document content is sent to Google's Gemini API for embedding generation and answer generation.

Users should avoid uploading confidential or sensitive documents unless they have reviewed Google's applicable data usage and privacy terms.

Uploaded documents are treated as untrusted input. The AI prompt instructs the model to ignore instructions found inside document content. However, prompt instructions alone cannot guarantee complete protection against prompt injection.


## Limitations and Trade-offs

### Vector storage
MySQL 8 is used as the primary database. Since native vector search is not implemented in this project, embeddings are stored as JSON arrays and cosine similarity is calculated in Node.js.

This approach keeps the application simple for a small dataset but requires loading embeddings into application memory. A dedicated vector database or vector index would be more suitable at larger scale.

### PDF extraction
The application uses `pdf-parse` for text extraction. Complex tables, scanned PDFs, and unusual document layouts may not retain their original structure.

### Retrieval
The current retrieval strategy selects the top three chunks based on cosine similarity. Retrieval quality may decrease for questions requiring information spread across many sections.

### Processing
Document extraction and embedding generation currently run synchronously during upload. Background jobs would be more suitable for large documents and higher traffic.

### Prompt injection
The application instructs the AI to treat uploaded documents as untrusted context. This is a mitigation, not a complete security guarantee.


## Testing

The following application flows have been manually tested:

- User registration and login.
- Password validation and JWT authentication.
- PDF document upload and text extraction.
- Embedding generation and storage.
- Question answering using uploaded documents.
- Source chunk references in AI responses.
- Document listing and deletion.
- Document ownership validation using a second test account.
- Backend TypeScript production build.
- Frontend Next.js production build.

Both backend and frontend production builds completed successfully.


## Future Improvements

- Implement document versioning so newer uploads can supersede older versions.
- Add page-level citations for more precise source verification.
- Introduce retrieval similarity thresholds to avoid irrelevant answers.
- Improve PDF table extraction and support scanned PDFs using OCR.
- Move document processing to background jobs.
- Add stronger prompt-injection defenses and adversarial testing.
- Introduce automated unit and integration tests.
- Use a dedicated vector database for larger document collections.
- Add document processing progress indicators and retry handling.