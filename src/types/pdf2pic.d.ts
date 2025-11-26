declare module "pdf2pic" {
  interface FromPathOptions {
    density?: number;
    format?: "png" | "jpg";
    width?: number;
    height?: number;
    saveFilename?: string;
    savePath?: string;
  }

  interface ConvertOptions {
    save?: boolean;
    saveFilename?: string;
    savePath?: string;
  }

  interface ConvertedImage {
    name: string;
    size: number;
    path: string;
    base64: string;
  }

  export function fromPath(
    filePath: string,
    options?: FromPathOptions
  ): {
    (page: number, convertOptions?: ConvertOptions): Promise<ConvertedImage>;
  };
}
