
import { extractPdfText } from "./services/pdf.service";

async function testPdfExtraction() {
  try {
    const result = await extractPdfText(
      "3d81c5d0-f3ed-42eb-b679-a2dd74ccb447.pdf"
    );

    console.log("PDF extraction successful!");
    console.log("Total pages:", result.totalPages);
    console.log("Extracted text length:", result.text.length);
    console.log("\nFirst 1000 characters:\n");
    console.log(result.text.substring(0, 1000));
  } catch (error) {
    console.error("PDF extraction failed:", error);
  }
}

testPdfExtraction();
    