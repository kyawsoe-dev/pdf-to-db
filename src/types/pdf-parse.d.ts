declare module "pdf-parse" {
  interface PDFInfo {
    PDFFormatVersion?: string;
    IsAcroFormPresent?: boolean;
    IsXFAPresent?: boolean;
    [key: string]: any;
  }

  interface PDFData {
    numpages: number;
    numrender: number;
    info: PDFInfo;
    metadata?: any;
    text: string;
  }

  function pdf(dataBuffer: Buffer | Uint8Array | string): Promise<PDFData>;

  export = pdf;
}
