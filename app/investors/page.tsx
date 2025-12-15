

import { ArrowUpRight, FileText, BarChart3, Users, PieChart } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Investors | NASDAQ: CYTH",
    description: "Investor relations, stock information, SEC filings, and corporate governance for Cyclo Therapeutics (NASDAQ: CYTH).",
};

export default function InvestorsPage() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    Investor <br />
                    <span className="text-cyclo-teal">Relations</span>
                </h1>
                <p className="text-xl text-cyclo-white/70 max-w-3xl leading-relaxed mb-8">
                    Transparent communication with our shareholders as we work to deliver value through clinical progression.
                </p>
            </section>

            {/* Stock Overview (Mock Data) */}
            <section className="px-6 max-w-7xl mx-auto mb-16">
                <div className="bg-white/5 border border-white/10 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <span className="text-sm font-bold text-cyclo-white/50 uppercase tracking-widest block mb-2">NASDAQ: CYTH</span>
                        <span className="text-6xl font-bold text-white tracking-tight">$1.42</span>
                        <span className="text-lg text-green-400 font-mono ml-4">▲ +2.1% (Today)</span>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-6 py-3 bg-cyclo-teal text-cyclo-navy font-bold rounded-sm hover:bg-white transition-colors">
                            Stock Quote
                        </button>
                        <button className="px-6 py-3 border border-white/20 text-white font-medium rounded-sm hover:bg-white/10 transition-colors">
                            SEC Filings
                        </button>
                    </div>
                </div>
            </section>

            {/* Governance & Links */}
            <section className="px-6 max-w-7xl mx-auto pb-24 grid md:grid-cols-3 gap-8">
                <div className="bg-cyclo-navy border border-white/10 p-8 rounded-xl h-full flex flex-col">
                    <FileText className="w-8 h-8 text-cyclo-teal mb-6" />
                    <h3 className="text-xl font-bold text-white mb-4">Press Releases</h3>
                    <p className="text-cyclo-white/70 mb-auto">
                        Stay up to date with the latest news, clinical milestones, and corporate announcements.
                    </p>
                    <Link href="#" className="mt-8 flex items-center gap-2 text-cyclo-teal font-medium hover:text-white transition-colors">
                        View News <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="bg-cyclo-navy border border-white/10 p-8 rounded-xl h-full flex flex-col">
                    <PieChart className="w-8 h-8 text-cyclo-teal mb-6" />
                    <h3 className="text-xl font-bold text-white mb-4">Financial Info</h3>
                    <p className="text-cyclo-white/70 mb-auto">
                        Access quarterly reports, annual filings, and financial presentations.
                    </p>
                    <Link href="#" className="mt-8 flex items-center gap-2 text-cyclo-teal font-medium hover:text-white transition-colors">
                        View Financials <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="bg-cyclo-navy border border-white/10 p-8 rounded-xl h-full flex flex-col">
                    <FileText className="w-8 h-8 text-cyclo-teal mb-6" />
                    <h3 className="text-xl font-bold text-white mb-4">Governance</h3>
                    <p className="text-cyclo-white/70 mb-auto">
                        Review our corporate governance documents, board committees, and ethics policies.
                    </p>
                    <Link href="#" className="mt-8 flex items-center gap-2 text-cyclo-teal font-medium hover:text-white transition-colors">
                        Governance Documents <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
