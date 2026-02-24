"use client";

import React from "react";
import {
  FileText,
  Combine,
  Scissors,
  Minimize,
  Image as ImageIcon,
  FileOutput,
  Type,
  Table,
  Zap,
  ShieldCheck,
  Globe
} from "lucide-react";
import { ToolCard } from "@/components/ToolCard";
import { motion } from "framer-motion";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="w-full bg-background flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-24 lg:py-40 overflow-hidden relative border-b border-white/5">
        <div className="w-full max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center gap-12 sm:gap-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-500 glass mb-4"
            >
              <Zap className="h-4 w-4" />
              <span>Fast, Privacy-focused, Browser-based</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.2] md:leading-[1.1] px-2"
            >
              Master Your Files with <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Precision & Style.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-[700px] text-base md:text-xl text-slate-500 dark:text-slate-400 px-4"
            >
              The ultimate toolkit for PDF manipulation, image conversion, and document processing.
              No uploads, no limits, all in your browser.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto px-4"
            >
              <button className="h-12 w-full sm:w-auto rounded-full bg-blue-600 px-8 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-all hover:scale-105">
                Explore All Tools
              </button>
              <button className="h-12 w-full sm:w-auto rounded-full border border-slate-200 dark:border-slate-800 px-8 text-sm font-semibold glass hover:bg-slate-50 dark:hover:bg-slate-900 transition-all hover:scale-105">
                Learn How it Works
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="w-full py-32 bg-slate-50/50 dark:bg-slate-950/50">
        <div className="w-full max-w-7xl mx-auto px-4">
          <div className="mb-20 space-y-4 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Powerful Tools</h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg">Everything you need to handle your files efficiently.</p>
          </div>

          <div className="flex flex-col gap-24">
            <div className="space-y-8">
              <h3 className="text-xl font-bold flex items-center justify-center gap-2">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                PDF Manipulation
              </h3>
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="w-full flex flex-wrap justify-center gap-6"
              >
                <ToolCard
                  title="PDF Merger"
                  description="Combine multiple PDF documents into a single file while maintaining order."
                  href="/pdf-merger"
                  icon={Combine}
                  color="bg-red-500/10 text-red-500"
                  className="w-full sm:w-[350px]"
                />
                <ToolCard
                  title="PDF Splitter"
                  description="Split your PDF files into individual pages or custom ranges."
                  href="/pdf-splitter"
                  icon={Scissors}
                  color="bg-orange-500/10 text-orange-500"
                  className="w-full sm:w-[350px]"
                />
                <ToolCard
                  title="PDF Compressor"
                  description="Reduce the file size of your PDFs without compromising too much on quality."
                  href="/pdf-compressor"
                  icon={Minimize}
                  color="bg-green-500/10 text-green-500"
                  className="w-full sm:w-[350px]"
                />
              </motion.div>
            </div>

            {/* Image Tools */}
            <div className="space-y-8">
              <h3 className="text-xl font-bold flex items-center justify-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                Image Conversion
              </h3>
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="w-full flex flex-wrap justify-center gap-6"
              >
                <ToolCard
                  title="Image Converter"
                  description="Convert between PNG, JPG, and WEBP formats instantly."
                  href="/image-converter"
                  icon={ImageIcon}
                  color="bg-blue-500/10 text-blue-500"
                  className="w-full sm:w-[350px]"
                />
                <ToolCard
                  title="PNG to SVG"
                  description="Transform your raster images into scalable vector graphics."
                  href="/png-to-svg"
                  icon={Type}
                  color="bg-purple-500/10 text-purple-500"
                  className="w-full sm:w-[350px]"
                />
              </motion.div>
            </div>

            {/* Document Tools */}
            <div className="space-y-8">
              <h3 className="text-xl font-bold flex items-center justify-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
                Document Processing
              </h3>
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="w-full flex flex-wrap justify-center gap-6"
              >
                <ToolCard
                  title="XLSX to CSV"
                  description="Convert Excel spreadsheets to clean CSV format for data analysis."
                  href="/xlsx-to-csv"
                  icon={Table}
                  color="bg-emerald-500/10 text-emerald-500"
                  className="w-full sm:w-[350px]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Features/Trust Section */}
      <section className="w-full py-32 border-t border-white/5">
        <div className="w-full max-w-7xl mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-3 text-center">
            <div className="space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 glass">
                <ShieldCheck className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold">Safe & Private</h4>
              <p className="text-slate-500 dark:text-slate-400">All processing happens in your browser. Your files never touch our servers.</p>
            </div>
            <div className="space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 glass">
                <Zap className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold">Instant Results</h4>
              <p className="text-slate-500 dark:text-slate-400">High-performance algorithms ensure your conversions are lightning fast.</p>
            </div>
            <div className="space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600 glass">
                <Globe className="h-8 w-8" />
              </div>
              <h4 className="text-xl font-bold">Always Free</h4>
              <p className="text-slate-500 dark:text-slate-400">No subscriptions, no hidden fees. Just high-quality tools for everyone.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
