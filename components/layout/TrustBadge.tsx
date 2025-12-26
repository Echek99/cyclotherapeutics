"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function TrustBadge() {
    // Mock stock data simulation
    const [stockPrice, setStockPrice] = useState("2.04");
    const [change, setChange] = useState("+3.2%");

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center"
        >
            <div className="group relative flex items-center bg-white/5 border border-white/10 rounded-full pl-1 pr-4 py-1.5 backdrop-blur-md overflow-hidden hover:border-cyclo-teal/30 hover:bg-white/10 transition-all duration-300">

                {/* Logo / Parent Identity */}
                <div className="flex items-center gap-3 pl-3 pr-2">
                    <div className="flex flex-col leading-tight">
                        <span className="text-[10px] uppercase tracking-widest text-cyclo-white/50 font-bold">A Subsidiary of</span>
                        <span className="text-xs font-bold text-white group-hover:text-cyclo-teal transition-colors">Rafael Holdings (NYSE: RFL)</span>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-6 w-px bg-white/10 mx-2 group-hover:bg-cyclo-teal/30 transition-colors" />

                {/* Stock Data (Hidden initially, expands/brightens on hover) */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                        <TrendingUp className="w-3 h-3 text-green-400" />
                        <span className="text-xs font-mono text-white">${stockPrice}</span>
                        <span className="text-[10px] font-mono text-green-400">{change}</span>
                    </div>

                    <Link
                        href="https://rafaelholdings.com"
                        target="_blank"
                        className="ml-1 p-1 rounded-full hover:bg-white/20 text-cyclo-white/50 hover:text-white transition-colors"
                    >
                        <ArrowUpRight className="w-3 h-3" />
                    </Link>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyclo-teal/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
            </div>
        </motion.div>
    );
}
