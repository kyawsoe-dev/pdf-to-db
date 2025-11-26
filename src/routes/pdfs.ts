import express, { Request, Response } from "express";
import multer from "multer";
import { uploadAndStorePdf } from "../controllers/pdfController";

const router = express.Router();
const upload = multer();

router.post("/upload", upload.single("pdf"), uploadAndStorePdf);

router.get("/", async (req: Request, res: Response) => {
  const prisma = (await import("../prisma")).default;
  const pdfs = await prisma.pdf.findMany({ take: 50, orderBy: { id: "desc" } });
  res.json({ pdfs });
});

export default router;
