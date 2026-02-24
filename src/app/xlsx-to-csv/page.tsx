"use client";

import React, { useState } from "react";
import { ArrowLeft, Table, Download, Loader2, FileSpreadsheet } from "lucide-react";
import Link from "next/link";
import { Dropzone } from "@/components/Dropzone";
import * as XLSX from "xlsx";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

export default function XlsxToCsvPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [convertedData, setConvertedData] = useState<{ name: string; csv: string } | null>(null);

    const handleConvert = async () => {
        if (files.length === 0) return;

        setIsProcessing(true);
        setConvertedData(null);

        try {
            const file = files[0];
            const data = await file.arrayBuffer();
            const workbook = XLSX.read(data);

            // Convert the first sheet to CSV
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            const csv = XLSX.utils.sheet_to_csv(worksheet);

            const newName = file.name.replace(/\.[^/.]+$/, "") + ".csv";
            setConvertedData({ name: newName, csv });

            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        } catch (error) {
            console.error("Conversion failed:", error);
            alert("Failed to convert Excel file. Please ensure it's a valid .xlsx or .xls file.");
        } finally {
            setIsProcessing(false);
        }
    };

    const downloadCsv = () => {
        if (!convertedData) return;
        const blob = new Blob([convertedData.csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", convertedData.name);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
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
                            <Table className="h-8 w-8 text-emerald-500" />
                            XLSX to CSV Converter
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Convert your Excel spreadsheets to a universal CSV format.
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid gap-8">
                    <div className="glass rounded-3xl p-4 sm:p-8 space-y-6">
                        <Dropzone
                            onFilesSelected={(f) => setFiles(f.slice(0, 1))}
                            maxFiles={1}
                            label="Select Excel File"
                            description="Upload a .xlsx or .xls file to convert"
                        />

                        <div className="flex justify-end pt-4">
                            <button
                                onClick={handleConvert}
                                disabled={files.length === 0 || isProcessing}
                                className="h-12 rounded-xl bg-emerald-600 px-8 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-700 transition-all flex items-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Converting...
                                    </>
                                ) : (
                                    <>
                                        <FileSpreadsheet className="h-4 w-4" />
                                        Convert to CSV
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {convertedData && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass rounded-3xl p-4 sm:p-8 border-green-500/20 bg-green-500/5 text-center space-y-4"
                            >
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                                    <Download className="h-8 w-8" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold text-emerald-700 dark:text-emerald-400">Conversion Complete!</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        Your CSV file is ready for download.
                                    </p>
                                </div>
                                <button
                                    onClick={downloadCsv}
                                    className="inline-flex h-12 items-center justify-center rounded-xl bg-emerald-600 px-8 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-700 transition-all hover:scale-105"
                                >
                                    Download .csv File
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
