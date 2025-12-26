"use client";

import { ArrowUpRight, TrendingUp } from "lucide-react";

export default function FinancialSnapshot() {
    return (
        <section className="relative z-20 -mt-8 mb-12 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="bg-[#F8FAFC] rounded-sm shadow-xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 border-l-4 border-cyclo-navy">

                    {/* Financial Data */}
                    <div className="flex items-center gap-12 w-full md:w-auto border-b md:border-b-0 md:border-r border-gray-200 pb-6 md:pb-0 md:pr-12">
                        <div className="flex flex-col">
                            <span className="text-slate-400 font-bold tracking-widest text-xs uppercase mb-1">NYSE Symbol</span>
                            <span className="text-cyclo-navy text-4xl font-bold tracking-tight">RFL</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-slate-400 font-bold tracking-widest text-xs uppercase mb-1">Current Price</span>
                            <div className="flex items-baseline gap-3">
                                <span className="text-cyclo-navy text-4xl font-mono font-bold">$2.04</span>
                                <span className="flex items-center text-sm font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                    <TrendingUp className="w-3 h-3 mr-1" /> +1.8%
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Latest News / PR */}
                    <div className="flex-1 w-full">
                        <div className="flex items-start justify-between gap-4 group cursor-pointer hover:bg-slate-50 p-4 rounded-lg transition-colors -mx-4 md:mx-0">
                            <div className="space-y-2">
                                <span className="text-cyclo-teal font-bold text-xs uppercase tracking-wider">Latest News</span>
                                <h3 className="text-cyclo-navy font-bold text-lg leading-snug group-hover:text-cyclo-blue transition-colors">
                                    TransportNPC™ Phase 3 Interim Analysis: DMC Recommends Study Continuation
                                </h3>
                                <p className="text-slate-500 text-sm">
                                    Positive signal validation supports ongoing enrollment strategy.
                                </p>
                            </div>
                            <div className="bg-white border border-slate-200 p-2 rounded-full shadow-sm group-hover:shadow-md transition-all group-hover:bg-cyclo-navy group-hover:border-cyclo-navy">
                                <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
