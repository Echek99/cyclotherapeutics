import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function SciencePage() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    The Science of <br />
                    <span className="text-cyclo-teal">Cellular Transport</span>
                </h1>
                <p className="text-xl text-cyclo-white/70 max-w-3xl leading-relaxed">
                    Targeting the root cause of Niemann-Pick Disease Type C and Alzheimer's Disease
                    by restoring the body's natural ability to transport cholesterol.
                </p>
            </section>

            {/* Role of Cholesterol */}
            <section className="py-16 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl font-bold mb-6 text-white">The Role of Cholesterol</h2>
                    <div className="space-y-6 text-cyclo-white/80 leading-relaxed">
                        <p>
                            Cholesterol is an essential component of the cell membrane, a structure which defines
                            an individual cell in the body. It also plays a vital role in the production of
                            important hormones, like testosterone and progesterone.
                        </p>
                        <p>
                            Because cholesterol is so important to the normal function of our cells, its synthesis
                            and degradation is tightly controlled by an array of cellular processes. When there is
                            an imbalance in cholesterol synthesis or metabolism, cells and organs may not function
                            properly, leading to disease.
                        </p>
                    </div>
                </div>
                <div className="bg-white/5 rounded-2xl p-8 h-[400px] flex items-center justify-center border border-white/10 relative overflow-hidden">
                    {/* IMAGE PLACEHOLDER: Diagram of a healthy cell membrane showing cholesterol integration */}
                    <div className="absolute inset-0 bg-blue-500/10" />
                    <span className="relative z-10 font-mono text-sm text-cyclo-teal">FIG 1: Healthy Cell Membrane</span>
                </div>
            </section>

            {/* The Problem */}
            <section className="py-16 bg-white/5 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1 bg-red-900/10 rounded-2xl p-8 h-[400px] flex items-center justify-center border border-red-500/20 relative overflow-hidden">
                        {/* IMAGE PLACEHOLDER: Diagram of lysosomal accumulation of cholesterol */}
                        <span className="relative z-10 font-mono text-sm text-red-400">FIG 2: Lysosomal Storage Defect</span>
                    </div>
                    <div className="order-1 md:order-2">
                        <h2 className="text-3xl font-bold mb-6 text-white">When Transport Fails</h2>
                        <div className="space-y-6 text-cyclo-white/80 leading-relaxed">
                            <p>
                                As the body uses cholesterol to perform its necessary functions, it freely transports
                                cholesterol in and out of the cell. However, when there is a defect in the
                                <span className="text-white font-medium"> Niemann-Pick gene</span>, the cell is unable to transport cholesterol out of the lysosomes.
                            </p>
                            <p>
                                This causes it to build up. This accumulation of cholesterol inhibits other cell functions,
                                essentially "choking" the cell, which leads to cell death, organ dysfunction, and ultimately,
                                fatal outcomes in untreated patients.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Solution */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-cyclo-teal text-sm font-bold tracking-widest uppercase mb-4">Our Technology</h2>
                    <h3 className="text-4xl md:text-5xl font-bold mb-6">Trappsol® Cyclo™</h3>
                    <p className="text-lg text-cyclo-white/80">
                        A proprietary formulation of hydroxypropyl beta cyclodextrin designed to act as a molecular sponge.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    <div className="bg-cyclo-navy border border-cyclo-teal/30 p-8 rounded-xl hover:bg-cyclo-teal/5 transition-colors">
                        <h4 className="text-xl font-bold text-cyclo-teal mb-4">1. Captures</h4>
                        <p className="text-cyclo-white/70">
                            With its unique cyclic structure, Trappsol® Cyclo™ binds to cholesterol trapped within cells.
                        </p>
                    </div>
                    <div className="bg-cyclo-navy border border-cyclo-teal/30 p-8 rounded-xl hover:bg-cyclo-teal/5 transition-colors">
                        <h4 className="text-xl font-bold text-cyclo-teal mb-4">2. Transports</h4>
                        <p className="text-cyclo-white/70">
                            It facilitates the movement of accumulated cholesterol out of cellular lysosomes, bypassing defective proteins.
                        </p>
                    </div>
                    <div className="bg-cyclo-navy border border-cyclo-teal/30 p-8 rounded-xl hover:bg-cyclo-teal/5 transition-colors">
                        <h4 className="text-xl font-bold text-cyclo-teal mb-4">3. Clears</h4>
                        <p className="text-cyclo-white/70">
                            The cholesterol is then processed and excreted, restoring normal cellular function and health.
                        </p>
                    </div>
                </div>

                <div className="text-center">
                    <Link href="/pipeline" className="inline-flex items-center gap-2 bg-cyclo-teal text-cyclo-navy font-bold px-8 py-4 rounded-sm hover:bg-white transition-colors">
                        View Clinical Pipeline <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
