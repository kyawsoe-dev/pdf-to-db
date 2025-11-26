import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import pdfRoutes from "./routes/pdfs";
import prisma from "./prisma";

dotenv.config();

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  req.setTimeout(10 * 60 * 1000);
  next();
});

app.get("/", (req: Request, res: Response) => {
  res.send("Hello Node+TS+Prisma");
});

app.use("/api/v1/pdfs", pdfRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    statusCode: 404,
    message: `Route ${req.originalUrl} not found`,
  });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("Internal Error:", err);

  res.status(err.statusCode || 500).json({
    statusCode: err.statusCode || 500,
    message: err.message || "Internal Server Error",
  });
});

const port = process.env.PORT || 4000;
const server = app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

process.on("SIGINT", async () => {
  console.log("SIGINT received. Closing prisma and server.");
  await prisma.$disconnect();
  server.close(() => process.exit(0));
});
