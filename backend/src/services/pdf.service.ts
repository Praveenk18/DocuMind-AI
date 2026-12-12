
import "dotenv/config";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFParse } from "pdf-parse";

export async function extractPdfText(
  storedName: string
): Promise<{ text: string; totalPages: number }> {
  const filePath = path.join(
    process.cwd(),
    "uploads",
    storedName
  );

  const fileBuffer = await readFile(filePath);

  const parser = new PDFParse({
    data: fileBuffer,
  });

  try {
    const result = await parser.getText();

    return {
      text: result.text,
      totalPages: result.total,
    };
  } finally {
    await parser.destroy();
  }
}
