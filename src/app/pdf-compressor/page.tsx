"use client";

import React, { useState } from "react";
import { ArrowLeft, Minimize, Download, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { Dropzone } from "@/components/Dropzone";
import { PDFDocument } from "pdf-lib";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

export default function PdfCompressorPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
    const [stats, setStats] = useState<{ original: number; compressed: number } | null>(null);

    const handleCompress = async () => {
        if (files.length === 0) return;

        setIsProcessing(true);
        setCompressedUrl(null);

        try {
            const file = files[0];
            const arrayBuffer = await file.arrayBuffer();
            const pdfDoc = await PDFDocument.load(arrayBuffer);

            // Basic optimization by re-saving with compression
            // Note: pdf-lib doesn't have deep image compression, but removing metadata/structural optimization helps
            const compressedBytes = await pdfDoc.save({ useObjectStreams: true });

            const blob = new Blob([compressedBytes as any], { type: "application/pdf" });
            const url = URL.createObjectURL(blob);

            setCompressedUrl(url);
            setStats({
                original: file.size,
                compressed: compressedBytes.length
            });

            confetti({
                particleCount: 80,
                spread: 50,
                origin: { y: 0.7 }
            });
        } catch (error) {
            console.error("Compression failed:", error);
            alert("Failed to optimize PDF. The file might already be optimized or is protected.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                        <Link
                            href="/"
                            className="inline-flex items-center text-sm text-slate-500 hover:text-blue-500 transition-colors mb-2"
                        >
                            <ArrowLeft className="mr-1 h-4 w-4" />
                            Back to Tools
                        </Link>
                        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                            <Minimize className="h-8 w-8 text-green-500" />
                            PDF Compressor
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Optimize and reduce PDF file size for easier sharing.
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid gap-8">
                    <div className="glass rounded-3xl p-4 sm:p-8 space-y-6">
                        <Dropzone
                            onFilesSelected={(f) => setFiles(f.slice(0, 1))}
                            maxFiles={1}
                            label="Select PDF to Compress"
                            description="Upload your PDF to start the optimization process"
                        />

                        <div className="flex justify-end pt-4">
                            <button
                                onClick={handleCompress}
                                disabled={files.length === 0 || isProcessing}
                                className="h-12 rounded-xl bg-green-600 px-8 text-sm font-semibold text-white shadow-lg shadow-green-500/25 hover:bg-green-700 transition-all flex items-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Optimizing...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="h-4 w-4" />
                                        Compress PDF
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {compressedUrl && stats && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="glass rounded-3xl p-4 sm:p-8 border-blue-500/20 bg-blue-500/5 space-y-6 text-center"
                            >
                                <div className="flex justify-center gap-8">
                                    <div className="space-y-1">
                                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Before</p>
                                        <p className="text-2xl font-bold">{(stats.original / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                    <div className="flex items-center text-blue-500">
                                        <ArrowLeft className="h-6 w-6 rotate-180" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">After</p>
                                        <p className="text-2xl font-bold text-blue-600">{(stats.compressed / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <a
                                        href={compressedUrl}
                                        download="compressed-bestool.pdf"
                                        className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-all hover:scale-105"
                                    >
                                        Download Optimized PDF
                                    </a>
                                </div>

                                <p className="text-xs text-slate-400">
                                    {stats.compressed < stats.original
                                        ? `Saved ${((1 - stats.compressed / stats.original) * 100).toFixed(1)}% of file size!`
                                        : "The file was already highly optimized."}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
