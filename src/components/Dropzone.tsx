"use client";

import React, { useCallback, useState } from "react";
import { Upload, X, File, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface DropzoneProps {
    onFilesSelected: (files: File[]) => void;
    accept?: Record<string, string[]>;
    maxFiles?: number;
    label?: string;
    description?: string;
    className?: string;
}

export function Dropzone({
    onFilesSelected,
    accept,
    maxFiles = 10,
    label = "Upload Files",
    description = "Drag and drop your files here, or click to browse",
    className
}: DropzoneProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const [error, setError] = useState<string | null>(null);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const processFiles = (newFiles: FileList | null) => {
        if (!newFiles) return;

        const validFiles: File[] = [];
        const fileArray = Array.from(newFiles);

        if (files.length + fileArray.length > maxFiles) {
            setError(`You can only upload up to ${maxFiles} files.`);
            return;
        }

        // Basic validation could be added here
        validFiles.push(...fileArray);

        const updatedFiles = [...files, ...validFiles];
        setFiles(updatedFiles);
        onFilesSelected(updatedFiles);
        setError(null);
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        processFiles(e.dataTransfer.files);
    }, [files, maxFiles, onFilesSelected]);

    const removeFile = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        onFilesSelected(updatedFiles);
    };

    return (
        <div className={cn("w-full space-y-4", className)}>
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById("file-input")?.click()}
                className={cn(
                    "relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 md:p-12 transition-all duration-300 cursor-pointer",
                    isDragging
                        ? "border-blue-500 bg-blue-500/5 scale-[1.01]"
                        : "border-slate-200 dark:border-slate-800 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-900/50"
                )}
            >
                <input
                    id="file-input"
                    type="file"
                    className="hidden"
                    multiple
                    onChange={(e) => processFiles(e.target.files)}
                />

                <div className="flex flex-col items-center space-y-4 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/10 text-blue-600">
                        <Upload className="h-8 w-8" />
                    </div>
                    <div className="space-y-1">
                        <p className="text-xl font-bold">{label}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            {description}
                        </p>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-600"
                    >
                        <AlertCircle className="h-4 w-4" />
                        <span>{error}</span>
                    </motion.div>
                )}

                {files.length > 0 && (
                    <div className="grid gap-3">
                        {files.map((file, index) => (
                            <motion.div
                                key={`${file.name}-${index}`}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-900 p-3 glass"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white dark:bg-slate-800 shadow-sm">
                                        <File className="h-5 w-5 text-blue-500" />
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="truncate text-sm font-medium">{file.name}</p>
                                        <p className="text-xs text-slate-500">
                                            {(file.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeFile(index);
                                    }}
                                    className="rounded-full p-1.5 hover:bg-red-500/10 hover:text-red-500 transition-colors"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
