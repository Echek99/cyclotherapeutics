import { ArrowRight, Activity, Brain } from "lucide-react";
import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Clinical Pipeline | Cyclo Therapeutics",
    description: "Overview of our clinical development pipeline including TransportNPC™ and Alzheimer's Disease programs.",
};

export default function PipelinePage() {
    return (
        <div className="pt-24 min-h-screen bg-white text-cyclo-navy">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    Clinical <br />
                    <span className="text-cyclo-teal">Pipeline</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-3xl leading-relaxed mb-8">
                    Advancing Trappsol® Cyclo™ through pivotal trials for devastating neurodegenerative diseases.
                </p>
            </section>

            {/* Pipeline Visual Chart */}
            <section className="pb-16 px-6 max-w-7xl mx-auto">
                <div className="relative mb-16 border border-slate-200 rounded-lg overflow-hidden bg-white shadow-2xl shadow-slate-200/50">
                    <Image
                        src="/images/CYTH_Pipeline_3.19.25-e1742582671674.png"
                        alt="Cyclo Therapeutics Clinical Pipeline Chart"
                        width={1200}
                        height={600}
                        className="w-full h-auto"
                        priority
                    />
                </div>
            </section>

            {/* Program Selection Cards */}
            <section className="pb-24 px-6 max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold mb-8 text-cyclo-navy">Explore Our Programs</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {/* NPC Card */}
                    <Link href="/pipeline/npc" className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyclo-navy/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="p-8 relative z-10">
                            <div className="w-12 h-12 rounded-full bg-cyclo-teal/10 flex items-center justify-center mb-6 group-hover:bg-cyclo-teal group-hover:text-white transition-colors text-cyclo-teal">
                                <Activity className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold text-cyclo-navy mb-3 group-hover:translate-x-1 transition-transform">Niemann-Pick Disease Type C</h3>
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                Our lead indication. A rare, fatal genetic disorder. Learn about our pivotal Phase 3 TransportNPC™ study.
                            </p>
                            <span className="inline-flex items-center text-cyclo-teal font-bold text-sm uppercase tracking-wide group-hover:gap-2 transition-all">
                                View Program Details <ArrowRight className="w-4 h-4 ml-2" />
                            </span>
                        </div>
                    </Link>

                    {/* Alzheimer's Card */}
                    <Link href="/pipeline/alzheimers" className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyclo-navy/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="p-8 relative z-10">
                            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors text-blue-600">
                                <Brain className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold text-cyclo-navy mb-3 group-hover:translate-x-1 transition-transform">Alzheimer's Disease</h3>
                            <p className="text-slate-600 mb-6 leading-relaxed">
                                Targeting the reduction of amyloid beta and tau. Learn about our Phase 2b study for early Alzheimer's.
                            </p>
                            <span className="inline-flex items-center text-blue-600 font-bold text-sm uppercase tracking-wide group-hover:gap-2 transition-all">
                                View Program Details <ArrowRight className="w-4 h-4 ml-2" />
                            </span>
                        </div>
                    </Link>
                </div>
            </section>
        </div>
    );
}
