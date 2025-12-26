import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import ScienceScrollyTelling from "@/components/science/ScienceScrollyTelling";


export const metadata: Metadata = {
    title: "The Science | Cellular Transport Restoration",
    description: "Discover how we target the root cause of NPC and Alzheimer's by restoring the body's natural cholesterol transport mechanisms.",
};

export default function SciencePage() {
    return (
        <div className="pt-24 min-h-screen bg-white text-cyclo-navy">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    The Science of <br />
                    <span className="text-cyclo-teal">Cellular Transport</span>
                </h1>
                <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
                    Targeting the root cause of Niemann-Pick Disease Type C and Alzheimer's Disease
                    by restoring the body's natural ability to transport cholesterol.
                </p>
            </section>

            {/* Scrollytelling Mechanism of Action */}
            <ScienceScrollyTelling />

            {/* Scientific Differentiation & Systemic Advantage */}
            <section className="py-24 px-6 max-w-full bg-slate-50 border-t border-slate-200">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-16 mb-16">
                        <div>
                            <h3 className="text-2xl font-bold mb-6 text-cyclo-teal">The "Fingerprint" Advantage</h3>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Trappsol® Cyclo™ is not a generic molecule. Mass spectrometry confirms a unique <strong>chemical fingerprint</strong> with a higher degree of substitution (DS ~6-7) compared to previous generation cyclodextrins (DS ~4-5).
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                This specific molecular architecture optimizes the balance between solubility and cholesterol-binding affinity, creating a distinct "super-structure" of dimers and heterodimers that drives its therapeutic efficacy.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-6 text-cyclo-teal">Systemic Delivery, CNS Impact</h3>
                            <p className="text-slate-600 leading-relaxed mb-6">
                                Unlike invasive intrathecal treatments, Trappsol® Cyclo™ is administered intravenously (IV).
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                <strong>Proven BBB Penetration:</strong> Clinical data confirms that systemic administration results in detectable drug levels in the cerebrospinal fluid (CSF). Biomarker analysis shows a statistically significant reduction in CSF Tau (neuronal damage marker) and an increase in serum 24S-hydroxycholesterol, proving that the drug engages its target in the brain.
                            </p>
                        </div>
                    </div>

                    {/* Research Visual */}
                    <div className="relative h-[400px] rounded-sm overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200/50">
                        <Image
                            src="/info-images/tablet-lab-graph.png"
                            alt="Tablet showing clinical trial data analysis"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-cyclo-navy/90 to-transparent" />
                        <div className="absolute bottom-6 left-6 max-w-lg">
                            <span className="text-cyclo-teal text-xs font-mono uppercase tracking-widest mb-1 block">Data Driven</span>
                            <h4 className="text-xl font-bold text-white">Rigorous Clinical Validation</h4>
                            <p className="text-white/80 text-sm mt-2">Our research combines advanced molecular modeling with robust clinical trial data.</p>
                        </div>
                    </div>
                </div>
            </section>



            {/* Call to Action */}
            <section className="py-16 px-6 max-w-7xl mx-auto border-t border-slate-100 bg-slate-50/50">
                <div className="text-center">
                    <Link href="/pipeline" className="inline-flex items-center gap-2 bg-cyclo-teal text-cyclo-navy font-bold px-8 py-4 rounded-sm hover:bg-cyclo-navy hover:text-white transition-all shadow-lg hover:shadow-xl">
                        View Clinical Pipeline <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

            {/* References */}
            <section className="py-12 px-6 max-w-7xl mx-auto border-t border-slate-200 opacity-60">
                <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-slate-400">Selected References</h4>
                <ol className="text-[10px] space-y-2 text-slate-500 list-decimal list-inside font-mono">
                    <li>Characterization of hydroxypropyl-beta-cyclodextrins used in the treatment of Niemann-Pick Disease type C1. (NIH / ResearchGate)</li>
                    <li>Rafael Holdings & Cyclo Therapeutics Merger Prospectus (SEC Form S-4).</li>
                    <li>TransportNPC™ Phase 3 Interim Analysis Data (June 2025).</li>
                    <li>Trappsol® Cyclo™ shows promising results in newborns with Niemann-Pick Disease Type C1 (NeurologyLive).</li>
                </ol>
            </section>
        </div>
    );
}
