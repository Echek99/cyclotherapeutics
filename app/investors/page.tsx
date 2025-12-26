

import { ArrowUpRight, FileText, BarChart3, Users, PieChart } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Investors | NASDAQ: CYTH",
    description: "Investor relations, stock information, SEC filings, and corporate governance for Cyclo Therapeutics (NASDAQ: CYTH).",
};

export default function InvestorsPage() {
    return (
        <div className="pt-24 min-h-screen bg-white text-cyclo-navy">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    Investor <br />
                    <span className="text-cyclo-teal">Relations</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-3xl leading-relaxed mb-8">
                    Transparent communication with our shareholders as we work to deliver value through clinical progression.
                </p>
            </section>

            {/* Stock Overview (Mock Data) */}
            <section className="px-6 max-w-7xl mx-auto mb-16">
                <div className="bg-white border border-slate-200 rounded-lg shadow-xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 border-l-4 border-l-cyclo-navy">
                    <div>
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block mb-2">NASDAQ: CYTH</span>
                        <span className="text-6xl font-bold text-cyclo-navy tracking-tight">$1.42</span>
                        <span className="text-lg text-green-600 font-mono ml-4 font-bold bg-green-50 px-2 py-1 rounded">▲ +2.1% (Today)</span>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-6 py-3 bg-cyclo-navy text-white font-bold rounded-sm hover:bg-cyclo-teal hover:text-cyclo-navy transition-colors shadow-lg">
                            Stock Quote
                        </button>
                        <button className="px-6 py-3 border border-slate-300 text-cyclo-navy font-bold rounded-sm hover:bg-slate-50 transition-colors">
                            SEC Filings
                        </button>
                    </div>
                </div>
            </section>

            {/* Governance & Links */}
            <section className="px-6 max-w-7xl mx-auto pb-24 grid md:grid-cols-3 gap-8">
                <div className="bg-white border border-slate-200 p-8 rounded-sm h-full flex flex-col shadow-lg hover:shadow-2xl transition-all duration-300 group">
                    <FileText className="w-8 h-8 text-cyclo-teal mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-bold text-cyclo-navy mb-4">Press Releases</h3>
                    <p className="text-slate-500 mb-auto">
                        Stay up to date with the latest news, clinical milestones, and corporate announcements.
                    </p>
                    <Link href="#" className="mt-8 flex items-center gap-2 text-cyclo-teal font-bold hover:text-cyclo-navy transition-colors border-b border-transparent hover:border-cyclo-navy w-fit pb-1">
                        View News <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="bg-white border border-slate-200 p-8 rounded-sm h-full flex flex-col shadow-lg hover:shadow-2xl transition-all duration-300 group">
                    <PieChart className="w-8 h-8 text-cyclo-teal mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-bold text-cyclo-navy mb-4">Financial Info</h3>
                    <p className="text-slate-500 mb-auto">
                        Access quarterly reports, annual filings, and financial presentations.
                    </p>
                    <Link href="#" className="mt-8 flex items-center gap-2 text-cyclo-teal font-bold hover:text-cyclo-navy transition-colors border-b border-transparent hover:border-cyclo-navy w-fit pb-1">
                        View Financials <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="bg-white border border-slate-200 p-8 rounded-sm h-full flex flex-col shadow-lg hover:shadow-2xl transition-all duration-300 group">
                    <Users className="w-8 h-8 text-cyclo-teal mb-6 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-bold text-cyclo-navy mb-4">Governance</h3>
                    <p className="text-slate-500 mb-auto">
                        Review our corporate governance documents, board committees, and ethics policies.
                    </p>
                    <Link href="#" className="mt-8 flex items-center gap-2 text-cyclo-teal font-bold hover:text-cyclo-navy transition-colors border-b border-transparent hover:border-cyclo-navy w-fit pb-1">
                        Governance Documents <ArrowUpRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
