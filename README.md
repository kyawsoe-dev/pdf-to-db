# Node.js TypeScript PDF Upload & Storage with Prisma

This project allows uploading PDF files, extracting text and page count, and storing the data in a SQLite/PostgreSQL database using **Prisma**. Built with **Node.js**, **TypeScript**, **Express**, and **pdf-parse**.

---

## Features

- Upload PDF files via HTTP endpoint
- Parse PDF text and page count using `pdf-parse`
- Store PDF metadata in database with Prisma
- Associate PDFs with users
- Proper error handling
- REST API endpoints

---

## Tech Stack

- Node.js
- TypeScript
- Express.js
- Prisma ORM
- pdf-parse (for PDF text extraction)
- SQLite / PostgreSQL (configurable via Prisma)
- Multer (for file uploads)

---