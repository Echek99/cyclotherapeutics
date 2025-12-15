

import { CheckCircle2, Circle } from "lucide-react";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Clinical Pipeline | Cyclo Therapeutics",
    description: "Track the progress of our clinical trials, including the TransportNPC™ Phase 3 study and our Phase 2b Alzheimer's program.",
};

export default function PipelinePage() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    Clinical <br />
                    <span className="text-cyclo-teal">Pipeline</span>
                </h1>
                <p className="text-xl text-cyclo-white/70 max-w-3xl leading-relaxed mb-8">
                    Leveraging scientific innovation to advance our lead candidate, Trappsol® Cyclo™,
                    through late-stage clinical development for rare and difficult-to-treat diseases.
                </p>
            </section>

            {/* Detailed Pipeline Table */}
            <section className="pb-24 px-6 max-w-7xl mx-auto">
                <div className="mb-16 border border-white/10 rounded-xl overflow-hidden bg-white/5">
                    <Image
                        src="/images/CYTH_Pipeline_3.19.25-e1742582671674.png"
                        alt="Cyclo Therapeutics Clinical Pipeline"
                        width={1200}
                        height={600}
                        className="w-full h-auto"
                    />
                </div>

                <div className="overflow-x-auto">
                    <div className="min-w-[800px] border border-white/10 rounded-lg bg-white/5">
                        {/* ID Header */}
                        <div className="grid grid-cols-12 gap-4 p-6 border-b border-white/10 text-sm font-bold text-cyclo-white/50 uppercase tracking-widest">
                            <div className="col-span-4">Program / Indication</div>
                            <div className="col-span-2">Pre-Clinical</div>
                            <div className="col-span-2">Phase 1</div>
                            <div className="col-span-2">Phase 2</div>
                            <div className="col-span-2">Phase 3</div>
                        </div>

                        {/* Row 1: NPC */}
                        <div className="grid grid-cols-12 gap-4 p-8 border-b border-white/10 items-center hover:bg-white/5 transition-colors group">
                            <div className="col-span-4">
                                <h3 className="text-xl font-bold text-white mb-1">Trappsol® Cyclo™</h3>
                                <p className="text-cyclo-teal text-sm mb-2">Niemann-Pick Disease Type C</p>
                                <p className="text-xs text-white/50">TransportNPC™ Study</p>
                            </div>
                            {/* Visual Bar Spanning Columns */}
                            <div className="col-span-8 relative h-4 bg-white/10 rounded-full overflow-hidden">
                                <div className="absolute top-0 left-0 h-full bg-cyclo-teal w-[90%] shadow-[0_0_10px_#00E0D0]" />
                            </div>
                        </div>

                        {/* Row 2: Alzheimer's */}
                        <div className="grid grid-cols-12 gap-4 p-8 items-center hover:bg-white/5 transition-colors group">
                            <div className="col-span-4">
                                <h3 className="text-xl font-bold text-white mb-1">Trappsol® Cyclo™</h3>
                                <p className="text-cyclo-teal text-sm mb-2">Alzheimer's Disease</p>
                            </div>
                            {/* Visual Bar Spanning Columns */}
                            <div className="col-span-8 relative h-4 bg-white/10 rounded-full overflow-hidden">
                                <div className="absolute top-0 left-0 h-full bg-cyclo-teal w-[65%]" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 grid md:grid-cols-2 gap-12">
                    <div className="bg-cyclo-navy border border-white/10 p-8 rounded-xl">
                        <h3 className="text-2xl font-bold text-white mb-4">TransportNPC™ (Phase 3)</h3>
                        <p className="text-cyclo-white/70 mb-6 leading-relaxed">
                            A pivotal Phase 3, randomized, double-blind, placebo-controlled study to evaluate the safety,
                            tolerability, and efficacy of Trappsol® Cyclo™ in patients with Niemann-Pick Disease Type C1.
                            This global study aims to provide the data necessary for regulatory approval.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-cyclo-white/80">
                                <CheckCircle2 className="w-5 h-5 text-cyclo-teal" /> Global enrollment
                            </li>
                            <li className="flex items-center gap-3 text-sm text-cyclo-white/80">
                                <CheckCircle2 className="w-5 h-5 text-cyclo-teal" /> Halting disease progression
                            </li>
                            <li className="flex items-center gap-3 text-sm text-cyclo-white/80">
                                <Circle className="w-5 h-5 text-cyclo-teal/50" /> Data readout anticipated
                            </li>
                        </ul>
                    </div>

                    <div className="bg-cyclo-navy border border-white/10 p-8 rounded-xl">
                        <h3 className="text-2xl font-bold text-white mb-4">Early Alzheimer's (Phase 2)</h3>
                        <p className="text-cyclo-white/70 mb-6 leading-relaxed">
                            A Phase 2b study evaluating Trappsol® Cyclo™ for the treatment of early Alzheimer's Disease.
                            The study targets the reduction of amyloid beta and tau proteins, leveraging the cholesterol
                            transport mechanism to clear toxic aggregates.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center gap-3 text-sm text-cyclo-white/80">
                                <CheckCircle2 className="w-5 h-5 text-cyclo-teal" /> Safety established
                            </li>
                            <li className="flex items-center gap-3 text-sm text-cyclo-white/80">
                                <CheckCircle2 className="w-5 h-5 text-cyclo-teal" /> Targeting root cause
                            </li>
                            <li className="flex items-center gap-3 text-sm text-cyclo-white/80">
                                <Circle className="w-5 h-5 text-cyclo-teal/50" /> Enrollment ongoing
                            </li>
                        </ul>
                        <div className="rounded-lg overflow-hidden border border-white/10 bg-black/40 p-4">
                            <Image
                                src="/images/ALZ_Chart.png"
                                alt="Alzheimer's Study Data"
                                width={500}
                                height={300}
                                className="w-full h-auto"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
