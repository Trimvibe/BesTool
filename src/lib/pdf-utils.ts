import { PDFDocument } from "pdf-lib";

export async function mergePDFs(files: File[]): Promise<Uint8Array> {
    const mergedPdf = await PDFDocument.create();

    for (const file of files) {
        const fileArrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(fileArrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    return await mergedPdf.save();
}

export async function splitPDF(file: File, ranges: string): Promise<Uint8Array[]> {
    const fileArrayBuffer = await file.arrayBuffer();
    const pdf = await PDFDocument.load(fileArrayBuffer);
    const totalPages = pdf.getPageCount();

    // Logic for ranges like "1-3, 5, 8-10"
    // For simplicity, let's just implement a basic version that splits into individual pages if no range
    const results: Uint8Array[] = [];

    // Parse ranges (basic version)
    const rangeparts = ranges.split(",").map(r => r.trim());

    for (const part of rangeparts) {
        const newPdf = await PDFDocument.create();
        if (part.includes("-")) {
            const [start, end] = part.split("-").map(Number);
            if (!isNaN(start) && !isNaN(end)) {
                const pagesToCopy = Array.from({ length: end - start + 1 }, (_, i) => start + i - 1)
                    .filter(p => p >= 0 && p < totalPages);
                const copiedPages = await newPdf.copyPages(pdf, pagesToCopy);
                copiedPages.forEach(p => newPdf.addPage(p));
            }
        } else {
            const pageNum = parseInt(part) - 1;
            if (!isNaN(pageNum) && pageNum >= 0 && pageNum < totalPages) {
                const [copiedPage] = await newPdf.copyPages(pdf, [pageNum]);
                newPdf.addPage(copiedPage);
            }
        }

        if (newPdf.getPageCount() > 0) {
            results.push(await newPdf.save());
        }
    }

    return results;
}
