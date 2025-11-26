import { Request, Response } from "express";
import prisma from "../prisma";
import PDFParser from "pdf2json";

export async function extractPdfText(buffer: Buffer) {
  return new Promise<{ text: string; numpages: number }>((resolve) => {
    const pdfParser = new PDFParser();

    pdfParser.on("pdfParser_dataError", (errData: any) => {
      const error =
        errData?.parserError instanceof Error ? errData.parserError : errData;

      console.error("PDF Error:", error);
      resolve({ text: "", numpages: 0 });
    });

    pdfParser.on("pdfParser_dataReady", (pdfData: any) => {
      let text = "";

      const safeDecode = (t: string) => {
        try {
          return decodeURIComponent(t);
        } catch {
          return t;
        }
      };

      pdfData.Pages.forEach((page: any) => {
        page.Texts.forEach((t: any) => {
          t.R.forEach((r: any) => {
            text += safeDecode(r.T) + " ";
          });
        });
        text += "\n";
      });

      resolve({
        text: text.trim(),
        numpages: pdfData.Pages.length,
      });
    });

    pdfParser.parseBuffer(buffer);
  });
}

export const uploadAndStorePdf = async (req: Request, res: Response) => {
  try {
    if (!req.file || !req.file.buffer || req.file.buffer.length === 0) {
      return res
        .status(400)
        .json({ message: "Uploaded file is empty or missing" });
    }

    console.log(
      "Uploaded file:",
      req.file.originalname,
      "Size:",
      req.file.buffer.length
    );

    const parsed = await extractPdfText(req.file.buffer);

    const pdfRecord = await prisma.pdf.create({
      data: {
        fileName: req.file.originalname,
        content: parsed.text,
        pages: parsed.numpages,
        user: { connect: { id: Number(req.body.userId) || 1 } },
      },
    });

    return res.status(201).json({ pdf: pdfRecord });
  } catch (err) {
    console.error("PDF processing error:", err);
    return res.status(500).json({
      message: "Failed to process PDF",
      error: String(err),
    });
  }
};
