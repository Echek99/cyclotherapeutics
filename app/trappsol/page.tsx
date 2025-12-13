"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Microscope, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function TrappsolPage() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-cyclo-teal font-mono text-sm tracking-widest uppercase mb-4">our lead candidate</h2>
                    <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                        Trappsol® Cyclo™
                        <span className="block text-3xl md:text-4xl text-cyclo-white/50 font-normal mt-4">Hydroxypropyl Beta Cyclodextrin</span>
                    </h1>
                    <p className="text-xl text-cyclo-white/70 max-w-3xl leading-relaxed">
                        A proprietary, intravenously administered formulation of HPβCD, optimizing specificity and tolerability
                        for the treatment of Niemann-Pick Disease Type C and Alzheimer's Disease.
                    </p>
                </motion.div>
            </section>

            {/* Molecule & Structure */}
            <section className="py-24 bg-white text-cyclo-navy relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-6">The Molecule</h2>
                        <p className="text-lg text-cyclo-navy/80 mb-6 leading-relaxed">
                            Trappsol® Cyclo™ is a cyclic oligosaccharide, a ring-shaped molecule made up of 7 glucose units.
                            Its unique toroidal structure creates a hydrophobic (water-repelling) internal cavity and a
                            hydrophilic (water-attracting) exterior.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Microscope className="w-6 h-6 text-cyclo-teal shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold">Affinity for Cholesterol</h4>
                                    <p className="text-sm text-cyclo-navy/70">The internal cavity is the perfect size to encapsulate cholesterol molecules.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <ShieldCheck className="w-6 h-6 text-cyclo-teal shrink-0 mt-1" />
                                <div>
                                    <h4 className="font-bold">Optimized Substitution</h4>
                                    <p className="text-sm text-cyclo-navy/70">Precisely controlled degree of substitution to maximize efficacy while minimizing toxicity.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="relative h-[500px] flex items-center justify-center bg-gray-50 rounded-3xl border border-gray-200">
                        {/* 
                    IMAGE PLACEHOLDER: 3D Render of Beta Cyclodextrin Ring 
                    Shows the toroidal shape (donut) capturing a cholesterol molecule.
                */}
                        <div className="relative w-80 h-80">
                            <div className="absolute inset-0 border-[40px] border-cyclo-navy/10 rounded-full animate-pulse" />
                            <div className="absolute inset-4 border-[20px] border-cyclo-teal/20 rounded-full" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                                <span className="block font-bold text-4xl text-cyclo-navy/20">HPβCD</span>
                                <span className="text-xs text-cyclo-teal font-mono uppercase">Toroidal Structure</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mechanism Deep Dive */}
            <section className="py-24 px-6 max-w-7xl mx-auto relative">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl font-bold mb-6">How It Works</h2>
                    <p className="text-lg text-cyclo-white/70">
                        Unlike enzyme replacement therapies that target proteins, Trappsol® Cyclo™ targets the substrate itself: Cholesterol.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-white/10 transition-colors">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-cyclo-teal/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                        <span className="text-6xl font-bold text-white/5 absolute bottom-4 right-4">01</span>

                        <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyclo-teal transition-colors">Extraction</h3>
                        <p className="text-cyclo-white/70 leading-relaxed">
                            Upon administration, the cyclodextrin molecules enter the lysosome and extract the trapped cholesterol
                            from the lysosomal membrane.
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-white/10 transition-colors">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-cyclo-blue/20 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                        <span className="text-6xl font-bold text-white/5 absolute bottom-4 right-4">02</span>

                        <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyclo-blue transition-colors">Transport</h3>
                        <p className="text-cyclo-white/70 leading-relaxed">
                            Acting as a shuttle, it moves the cholesterol out of the lysosome to the cytoplasm (`cytosol`),
                            bypassing the defective NPC1 protein.
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-white/10 transition-colors">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
                        <span className="text-6xl font-bold text-white/5 absolute bottom-4 right-4">03</span>

                        <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-green-400 transition-colors">Utilization</h3>
                        <p className="text-cyclo-white/70 leading-relaxed">
                            Once free, the cholesterol is processed normally by the cell—used for membrane repair, hormone synthesis,
                            or excreted (`efflux`).
                        </p>
                    </div>
                </div>
            </section>

            {/* Manufacturing & Purity */}
            <section className="py-24 bg-gradient-to-br from-cyclo-blue to-cyclo-navy relative">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-3xl font-bold mb-6">Not All Cyclodextrins Are Equal</h2>
                        <p className="text-cyclo-white/80 mb-6 leading-relaxed">
                            Trappsol® Cyclo™ is manufactured under strict cGMP (Current Good Manufacturing Practice) guidelines
                            specifically for parenteral (IV) use. Generic cyclodextrins often contain impurities (`endotoxins`)
                            that make them unsafe for injection.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/10 p-4 rounded-lg flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                                <span className="font-bold text-sm">Low Endotoxins</span>
                            </div>
                            <div className="bg-white/10 p-4 rounded-lg flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                                <span className="font-bold text-sm">Specific Substitution</span>
                            </div>
                            <div className="bg-white/10 p-4 rounded-lg flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                                <span className="font-bold text-sm">US & EU Approved</span>
                            </div>
                            <div className="bg-white/10 p-4 rounded-lg flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-400" />
                                <span className="font-bold text-sm">Consistent Profile</span>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 md:order-2 bg-white/5 p-8 rounded-2xl border border-white/10 text-center">
                        <h3 className="text-xl font-bold mb-2">Pharmaceutical Grade</h3>
                        <div className="text-6xl font-bold text-cyclo-teal my-6">99.9%</div>
                        <p className="text-sm text-cyclo-white/60 uppercase tracking-widest">Purity Standard</p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center">
                <h2 className="text-3xl font-bold mb-8">See It In Action</h2>
                <Link href="/science" className="inline-flex items-center gap-3 bg-cyclo-teal text-cyclo-navy font-bold px-8 py-4 rounded-sm hover:bg-white transition-colors">
                    View Scientific Visualization <ArrowRight className="w-5 h-5" />
                </Link>
            </section>
        </div>
    );
}
