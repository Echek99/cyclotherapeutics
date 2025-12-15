"use client";

import { ArrowUpRight } from "lucide-react";

export default function InvestorTicker() {
    return (
        <section id="investors" className="border-t border-white/10 bg-black/20 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">

                {/* Ticker Info */}
                <div className="flex items-center gap-8">
                    <div className="flex flex-col">
                        <span className="text-xs text-white/50 uppercase tracking-widest">NASDAQ</span>
                        <span className="text-2xl font-bold text-white tracking-widest">CYTH</span>
                    </div>
                    <div className="h-8 w-[1px] bg-white/10" />
                    <div className="flex flex-col">
                        <span className="text-xs text-white/50 uppercase tracking-widest">Stock Price</span>
                        <span className="text-lg font-mono text-cyclo-teal">$1.42 <span className="text-xs text-green-400 ml-1">▲ +2.1%</span></span>
                    </div>
                </div>

                {/* Latest detailed PR */}
                <div className="flex-1 md:pl-12 w-full md:w-auto">
                    <div className="flex items-center justify-between md:justify-end gap-4 p-3 rounded-md bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                        <span className="text-xs text-cyclo-teal font-bold uppercase whitespace-nowrap px-2 py-1 bg-cyclo-teal/10 rounded">Press Release</span>
                        <p className="text-sm text-white truncate max-w-[200px] md:max-w-md group-hover:text-cyclo-teal transition-colors">
                            Cyclo Therapeutics Announces Positive Interim Data from TransportNPC Study
                        </p>
                        <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
                    </div>
                </div>

            </div>
        </section>
    );
}
