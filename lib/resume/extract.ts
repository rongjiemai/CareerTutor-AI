import mammoth from "mammoth";
import { extractText } from "unpdf";

export async function extractResumeText(fileName: string, bytes: ArrayBuffer) {
  const lowerName = fileName.toLowerCase();
  if (lowerName.endsWith(".pdf")) {
    const result = await extractText(new Uint8Array(bytes), {
      mergePages: true,
      pages: Array.from({ length: 50 }, (_, index) => index + 1),
    });
    return result.text;
  }
  if (lowerName.endsWith(".docx")) {
    const result = await mammoth.extractRawText({ buffer: Buffer.from(bytes) });
    return result.value;
  }
  throw new Error("Only PDF and DOCX resumes are supported.");
}
