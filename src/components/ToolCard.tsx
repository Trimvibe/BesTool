"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolCardProps {
    title: string;
    description: string;
    href: string;
    icon: LucideIcon;
    color: string;
    className?: string;
}

export function ToolCard({ title, description, href, icon: Icon, color, className }: ToolCardProps) {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={cn("group relative overflow-hidden rounded-2xl p-6 glass hover:shadow-2xl transition-all duration-300 flex flex-col min-h-[200px]", className)}
        >
            <Link href={href} className="block space-y-4 text-center">
                <div
                    className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 mx-auto",
                        color || "bg-blue-600/10 text-blue-600"
                    )}
                >
                    <Icon className="h-6 w-6" />
                </div>

                <div className="space-y-2">
                    <h3 className="text-xl font-bold tracking-tight group-hover:text-blue-500 transition-colors">
                        {title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {description}
                    </p>
                </div>

                <div className="pt-4 flex items-center justify-center text-xs font-semibold text-blue-500 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-1 group-hover:translate-y-0">
                    <span>TRY NOW</span>
                    <svg className="ml-1 h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            </Link>

            {/* Background glow effect */}
            <div className="absolute -right-4 -top-4 -z-10 h-24 w-24 rounded-full bg-blue-500/5 blur-2xl group-hover:bg-blue-500/20 transition-all duration-500" />
        </motion.div>
    );
}
