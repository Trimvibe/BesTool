"use client";

import React, { useState } from "react";
import { ArrowLeft, Combine, Download, Loader2 } from "lucide-react";
import Link from "next/link";
import { Dropzone } from "@/components/Dropzone";
import { mergePDFs } from "@/lib/pdf-utils";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

export default function PdfMergerPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [mergedUrl, setMergedUrl] = useState<string | null>(null);

    const handleMerge = async () => {
        if (files.length < 2) return;

        setIsProcessing(true);
        setMergedUrl(null);

        try {
            const mergedBytes = await mergePDFs(files);
            const blob = new Blob([mergedBytes as any], { type: "application/pdf" });
            const url = URL.createObjectURL(blob);
            setMergedUrl(url);

            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        } catch (error) {
            console.error("Fusion failed:", error);
            alert("Failed to merge PDFs. Please ensure all files are valid PDF documents.");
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
                            <Combine className="h-8 w-8 text-red-500" />
                            PDF Merger
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Combine multiple PDF documents into a single professional file.
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid gap-8">
                    <div className="glass rounded-3xl p-4 sm:p-8 space-y-6">
                        <Dropzone
                            onFilesSelected={setFiles}
                            label="Select PDFs to Merge"
                            description="Drop PDF files here (minimum 2 files needed)"
                        />

                        <div className="flex items-center justify-between pt-4">
                            <p className="text-sm text-slate-500">
                                {files.length} file(s) selected
                            </p>

                            <button
                                onClick={handleMerge}
                                disabled={files.length < 2 || isProcessing}
                                className="h-12 rounded-xl bg-blue-600 px-8 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Merging...
                                    </>
                                ) : (
                                    <>
                                        <Combine className="h-4 w-4" />
                                        Merge PDF
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {mergedUrl && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass rounded-3xl p-4 sm:p-8 border-green-500/20 bg-green-500/5 text-center space-y-4"
                            >
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                                    <Download className="h-8 w-8" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold text-green-700 dark:text-green-400">Success!</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Your PDFs have been merged successfully.
                                    </p>
                                </div>
                                <a
                                    href={mergedUrl}
                                    download="merged-bestool.pdf"
                                    className="inline-flex h-12 items-center justify-center rounded-xl bg-green-600 px-8 text-sm font-semibold text-white shadow-lg shadow-green-500/25 hover:bg-green-700 transition-all hover:scale-105"
                                >
                                    Download Merged PDF
                                </a>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
