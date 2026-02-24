"use client";

import React, { useState } from "react";
import { ArrowLeft, Image as ImageIcon, Download, Loader2 } from "lucide-react";
import Link from "next/link";
import { Dropzone } from "@/components/Dropzone";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Format = "image/png" | "image/jpeg" | "image/webp";

export default function ImageConverterPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [targetFormat, setTargetFormat] = useState<Format>("image/jpeg");
    const [isProcessing, setIsProcessing] = useState(false);
    const [convertedUrls, setConvertedUrls] = useState<{ url: string; name: string }[]>([]);

    const handleConvert = async () => {
        if (files.length === 0) return;

        setIsProcessing(true);
        setConvertedUrls([]);

        try {
            const results = await Promise.all(
                files.map(async (file) => {
                    const img = new window.Image();
                    const url = URL.createObjectURL(file);

                    await new Promise((resolve, reject) => {
                        img.onload = resolve;
                        img.onerror = reject;
                        img.src = url;
                    });

                    const canvas = document.createElement("canvas");
                    canvas.width = img.width;
                    canvas.height = img.height;

                    const ctx = canvas.getContext("2d");
                    if (!ctx) throw new Error("Could not get canvas context");

                    // If JPEG, fill white background (in case of PNG transparency)
                    if (targetFormat === "image/jpeg") {
                        ctx.fillStyle = "#ffffff";
                        ctx.fillRect(0, 0, canvas.width, canvas.height);
                    }

                    ctx.drawImage(img, 0, 0);

                    const dataUrl = canvas.toDataURL(targetFormat, 0.9);
                    const extension = targetFormat.split("/")[1];
                    const newName = file.name.replace(/\.[^/.]+$/, "") + `.${extension}`;

                    return { url: dataUrl, name: newName };
                })
            );

            setConvertedUrls(results);
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        } catch (error) {
            console.error("Conversion failed:", error);
            alert("Failed to convert image. Please ensure you uploaded a valid image file.");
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
                            <ImageIcon className="h-8 w-8 text-blue-500" />
                            Image Converter
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Instantly convert your images between PNG, JPG, and WEBP formats.
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid gap-8">
                    <div className="glass rounded-3xl p-4 sm:p-8 space-y-6">
                        <Dropzone
                            onFilesSelected={setFiles}
                            label="Select Images"
                            description="Drop PNG, JPG, or WEBP files here"
                        />

                        {files.length > 0 && (
                            <div className="space-y-6 pt-4">
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold">Target Format</label>
                                    <div className="flex flex-wrap gap-3">
                                        {[
                                            { label: "JPG", value: "image/jpeg" },
                                            { label: "PNG", value: "image/png" },
                                            { label: "WEBP", value: "image/webp" }
                                        ].map((fmt) => (
                                            <button
                                                key={fmt.value}
                                                onClick={() => setTargetFormat(fmt.value as Format)}
                                                className={cn(
                                                    "px-6 py-2 rounded-xl text-sm font-medium transition-all",
                                                    targetFormat === fmt.value
                                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                                                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                                                )}
                                            >
                                                {fmt.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        onClick={handleConvert}
                                        disabled={isProcessing}
                                        className="h-12 rounded-xl bg-blue-600 px-8 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-all flex items-center gap-2"
                                    >
                                        {isProcessing ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                Converting...
                                            </>
                                        ) : (
                                            <>
                                                <Download className="h-4 w-4" />
                                                Convert All
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <AnimatePresence>
                        {convertedUrls.length > 0 && (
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
                                        <h3 className="text-xl font-bold text-green-700 dark:text-green-400">Conversion Ready!</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            Your images have been converted to {targetFormat.split("/")[1].toUpperCase()} successfully.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid gap-3 pt-4">
                                    {convertedUrls.map((res, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800">
                                            <div className="flex items-center gap-3">
                                                <img src={res.url} className="h-10 w-10 object-cover rounded shadow-sm" alt="Preview" />
                                                <span className="text-sm font-medium truncate max-w-[200px]">{res.name}</span>
                                            </div>
                                            <a
                                                href={res.url}
                                                download={res.name}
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
