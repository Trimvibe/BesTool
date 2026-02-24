"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, Type, Download, Loader2, Wand2 } from "lucide-react";
import Link from "next/link";
import { Dropzone } from "@/components/Dropzone";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";

// Declare global ImageTracer
const getTracer = () => (window as any).ImageTracer;

export default function PngToSvgPage() {
    const [files, setFiles] = useState<File[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [svgData, setSvgData] = useState<string | null>(null);
    const [scriptLoaded, setScriptLoaded] = useState(false);

    useEffect(() => {
        // Dynamically load ImageTracer if it's not available
        if (typeof (window as any).ImageTracer === "undefined") {
            const script = document.createElement("script");
            script.src = "https://cdn.jsdelivr.net/gh/jseidelin/imagetracerjs/imagetracer_v1.2.6.js";
            script.async = true;
            script.onload = () => setScriptLoaded(true);
            document.body.appendChild(script);
        } else {
            setScriptLoaded(true);
        }
    }, []);

    const handleVectorize = async () => {
        if (files.length === 0 || !scriptLoaded) return;

        setIsProcessing(true);
        setSvgData(null);

        try {
            const file = files[0];
            const url = URL.createObjectURL(file);

            // Use ImageTracer to convert PNG to SVG string
            const tracer = getTracer();
            if (tracer) {
                tracer.imageToSVG(
                    url,
                    (svgString: string) => {
                        setSvgData(svgString);
                        setIsProcessing(false);
                        confetti({
                            particleCount: 100,
                            spread: 70,
                            origin: { y: 0.6 }
                        });
                    },
                    { ltres: 1, qtres: 1, scale: 1, strokewidth: 0.5 } // High quality settings
                );
            } else {
                throw new Error("ImageTracer not loaded");
            }
        } catch (error) {
            console.error("Vectorization failed:", error);
            alert("Failed to vectorize image. Please ensure it's a valid PNG/JPG.");
            setIsProcessing(false);
        }
    };

    const downloadSvg = () => {
        if (!svgData) return;
        const blob = new Blob([svgData], { type: "image/svg+xml" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "vector-bestool.svg");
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
                            <Type className="h-8 w-8 text-purple-500" />
                            PNG to SVG Vectorizer
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Transform your pixel-based images into infinitely scalable vector graphics.
                        </p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid gap-8">
                    <div className="glass rounded-3xl p-4 sm:p-8 space-y-6">
                        <Dropzone
                            onFilesSelected={(f) => setFiles(f.slice(0, 1))}
                            maxFiles={1}
                            label="Select Image to Vectorize"
                            description="Upload a PNG or JPG to convert to SVG"
                        />

                        <div className="flex justify-end pt-4">
                            <button
                                onClick={handleVectorize}
                                disabled={files.length === 0 || isProcessing || !scriptLoaded}
                                className="h-12 rounded-xl bg-purple-600 px-8 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 hover:bg-purple-700 transition-all flex items-center gap-2"
                            >
                                {isProcessing ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Vectorizing...
                                    </>
                                ) : (
                                    <>
                                        <Wand2 className="h-4 w-4" />
                                        Vectorize Image
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {svgData && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass rounded-3xl p-4 sm:p-8 border-purple-500/20 bg-purple-500/5 text-center space-y-6"
                            >
                                <div className="mx-auto max-w-[300px] aspect-square flex items-center justify-center bg-white dark:bg-slate-900 rounded-2xl shadow-inner overflow-hidden p-4 border border-slate-100 dark:border-slate-800">
                                    <div dangerouslySetInnerHTML={{ __html: svgData }} className="w-full h-full [&>svg]:w-full [&>svg]:h-full" />
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <h3 className="text-xl font-bold text-purple-700 dark:text-purple-400">Magic!</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            Your image has been converted to a scalable vector.
                                        </p>
                                    </div>
                                    <button
                                        onClick={downloadSvg}
                                        className="inline-flex h-12 items-center justify-center rounded-xl bg-purple-600 px-8 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 hover:bg-purple-700 transition-all hover:scale-105"
                                    >
                                        Download SVG File
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
