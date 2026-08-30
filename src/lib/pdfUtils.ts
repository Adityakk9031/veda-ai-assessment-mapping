// Utility functions for converting image files and PDFs to base64 / data URLs and extracting text items

export interface ExtractedTextItem {
  str: string;
  ymin: number;
  xmin: number;
  ymax: number;
  xmax: number;
  pageNumber: number;
}

export interface ProcessedDocument {
  pageImages: string[];
  textItems: ExtractedTextItem[];
  fullText: string;
}

export async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file as string'));
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function convertPdfOrImagesToPages(files: File[]): Promise<{
  pageImages: string[];
  textItems: ExtractedTextItem[];
}> {
  const pageImages: string[] = [];
  const textItems: ExtractedTextItem[] = [];

  for (const file of files) {
    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      try {
        const arrayBuffer = await file.arrayBuffer();
        if (typeof window !== 'undefined') {
          try {
            const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
            const loadingTask = pdfjs.getDocument({
              data: new Uint8Array(arrayBuffer),
              useSystemFonts: true,
            } as any);
            const pdf = await loadingTask.promise;

            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
              const page = await pdf.getPage(pageNum);
              const viewport = page.getViewport({ scale: 2.0 });

              // Extract text content & coordinates
              const textContent = await page.getTextContent();
              for (const item of textContent.items as any[]) {
                if (!item.str || !item.str.trim()) continue;

                const x = item.transform[4];
                const y = item.transform[5];
                const width = item.width || 50;
                const height = item.height || 14;

                const xmin = Math.max(0, Math.min(100, (x / viewport.width) * 100));
                const ymin = Math.max(0, Math.min(100, ((viewport.height - y - height) / viewport.height) * 100));
                const xmax = Math.max(0, Math.min(100, ((x + width) / viewport.width) * 100));
                const ymax = Math.max(0, Math.min(100, ((viewport.height - y) / viewport.height) * 100));

                textItems.push({
                  str: item.str,
                  ymin,
                  xmin,
                  ymax,
                  xmax,
                  pageNumber: pageNum,
                });
              }

              // Render page to high-res canvas image
              const canvas = document.createElement('canvas');
              const context = canvas.getContext('2d');
              canvas.height = viewport.height;
              canvas.width = viewport.width;

              if (context) {
                await page.render({ canvasContext: context, viewport } as any).promise;
                pageImages.push(canvas.toDataURL('image/jpeg', 0.92));
              }
            }
          } catch (renderErr) {
            console.warn('PDF canvas render attempt:', renderErr);
            const dataUrl = await fileToDataUrl(file);
            pageImages.push(dataUrl);
          }
        } else {
          const dataUrl = await fileToDataUrl(file);
          pageImages.push(dataUrl);
        }
      } catch (err) {
        console.warn('PDF read error:', err);
        const dataUrl = await fileToDataUrl(file);
        pageImages.push(dataUrl);
      }
    } else if (file.type.startsWith('image/')) {
      const dataUrl = await fileToDataUrl(file);
      pageImages.push(dataUrl);
    }
  }

  return { pageImages, textItems };
}
