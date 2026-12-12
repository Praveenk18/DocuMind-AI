import { extractPdfText } from "./pdf.service";
import { splitTextIntoChunks } from "./chunk.service";

export async function processPdfDocument(storedName: string) {
  // Step 1: Extract text from PDF
  const pdfResult = await extractPdfText(storedName);

  // Step 2: Split extracted text into chunks
  const chunks = splitTextIntoChunks(pdfResult.text);

  return {
    totalPages: pdfResult.totalPages,
    totalChunks: chunks.length,
    chunks,
  };
}