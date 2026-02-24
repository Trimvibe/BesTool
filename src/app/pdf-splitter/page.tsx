"use client";

import React, { useState } from "react";
import { ArrowLeft, Scissors, Download, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Dropzone } from "@/components/Dropzone";
import { splitPDF } from "@/lib/pdf-utils";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

export default function PdfSplitterPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [ranges, setRanges] = useState("1");
    const [isProcessing, setIsProcessing] = useState(false);
    const [splitUrls, setSplitUrls] = useState<string[]>([]);

    const handleSplit = async () => {
        if (files.length === 0) return;

        setIsProcessing(true);
        setSplitUrls([]);

        try {
            const splitBytesArray = await splitPDF(files[0], ranges);
            const urls = splitBytesArray.map(bytes => {
                const blob = new Blob([bytes as any], { type: "application/pdf" });
                return URL.createObjectURL(blob);
            });
            setSplitUrls(urls);

            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        } catch (error) {
            console.error("Splitting failed:", error);
            alert("Failed to split PDF. Please check your page ranges.");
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
                            <Scissors className="h-8 w-8 text-orange-500" />
                            PDF Splitter
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Extract specific pages or ranges from your PDF document.
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid gap-8">
                    <div className="glass rounded-3xl p-4 sm:p-8 space-y-6">
                        <Dropzone
                            onFilesSelected={(f) => setFiles(f.slice(0, 1))}
                            maxFiles={1}
                            label="Select PDF to Split"
                            description="Upload a single PDF file to begin extraction"
                        />

                        {files.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="space-y-4 pt-4"
                            >
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Page Ranges</label>
                                    <input
                                        type="text"
                                        value={ranges}
                                        onChange={(e) => setRanges(e.target.value)}
                                        placeholder="e.g. 1, 2-5, 10"
                                        className="w-full h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                    />
                                    <p className="text-xs text-slate-400 flex items-center gap-1">
                                        <AlertCircle className="h-3 w-3" />
                                        Separate ranges with commas (e.g., "1-3, 5, 8-10").
                                    </p>
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        onClick={handleSplit}
                                        disabled={isProcessing}
                                        className="h-12 rounded-xl bg-orange-600 px-8 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 hover:bg-orange-700 transition-all flex items-center gap-2"
                                    >
                                        {isProcessing ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                Splitting...
                                            </>
                                        ) : (
                                            <>
                                                <Scissors className="h-4 w-4" />
                                                Split PDF
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    <AnimatePresence>
                        {splitUrls.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass rounded-3xl p-4 sm:p-8 border-green-500/20 bg-green-500/5 space-y-4"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                                        <Download className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-green-700 dark:text-green-400">Files Ready!</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            We've generated {splitUrls.length} file(s) based on your ranges.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid gap-3 pt-4">
                                    {splitUrls.map((url, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800">
                                            <span className="text-sm font-medium">Part {idx + 1}.pdf</span>
                                            <a
                                                href={url}
                                                download={`split-part-${idx + 1}.pdf`}
                                                className="text-xs font-bold text-blue-500 hover:text-blue-600 flex items-center gap-1"
                                            >
                                                DOWNLOAD
                                                <Download className="h-3 w-3" />
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
