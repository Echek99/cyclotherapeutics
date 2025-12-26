"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CorporateSeal() {
    return (
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 py-8 border-t border-white/5 opacity-80 hover:opacity-100 transition-opacity">
            {/* Context Label */}
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold shrink-0">
                A Wholly Owned Subsidiary of
            </span>

            <div className="flex items-center gap-6">
                {/* Rafael Holdings Identity */}
                <Link
                    href="https://rafaelholdings.com"
                    target="_blank"
                    className="flex items-center gap-3 group"
                >
                    {/* Simulated Grayscale Logo */}
                    <div className="flex flex-col">
                        <span className="text-xl font-bold text-white/90 group-hover:text-white transition-colors">
                            Rafael <span className="font-light">Holdings</span>
                        </span>
                    </div>
                </Link>

                {/* Vertical Divider */}
                <div className="h-8 w-px bg-white/10" />

                {/* Ticker Badge */}
                <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-widest text-white/30">NYSE</span>
                    <span className="text-sm font-bold font-mono text-white/70">RFL</span>
                </div>
            </div>
        </div>
    );
}
