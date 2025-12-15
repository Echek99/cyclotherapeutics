"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Microscope, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function TrappsolContent() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">
                        Trappsol® <span className="text-cyclo-teal">Cyclo™</span>
                    </h1>
                    <p className="text-xl text-cyclo-white/70 max-w-3xl leading-relaxed">
                        Our proprietary formulation of hydroxypropyl beta cyclodextrin, designed to function as a molecular sponge,
                        capturing and transporting cholesterol to restore cellular health in Niemann-Pick Disease Type C.
                    </p>
                </motion.div>
            </section>

            {/* Molecule Visualization */}
            <section className="py-12 w-full overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1 relative h-[500px] flex items-center justify-center">
                        <div className="absolute inset-0 bg-cyclo-teal/10 blur-[100px] rounded-full" />
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                            className="relative z-10 w-full h-full max-w-[500px]"
                        >
                            <Image
                                src="/images/CYTH_Molecule_3D.png"
                                alt="Trappsol Cyclo Molecule Structure"
                                fill
                                className="object-contain"
                            />
                        </motion.div>
                    </div>
                    <div className="order-1 md:order-2 space-y-8">
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Structure & Function</h2>
                            <p className="text-cyclo-white/80 leading-relaxed">
                                Trappsol® Cyclo™ is a cyclic oligosaccharide with a hydrophobic cavity and a hydrophilic exterior.
                                This unique structure allows it to encapsulate hydrophobic molecules—like cholesterol—within its core,
                                making them soluble and transportable within the aqueous environment of the cell.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                                <ShieldCheck className="w-8 h-8 text-cyclo-teal mb-4" />
                                <h3 className="font-bold mb-2">Safety Profile</h3>
                                <p className="text-sm text-cyclo-white/60">Extensive clinical data demonstrating a favorable safety profile in long-term use.</p>
                            </div>
                            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                                <Microscope className="w-8 h-8 text-cyclo-teal mb-4" />
                                <h3 className="font-bold mb-2">Specificity</h3>
                                <p className="text-sm text-cyclo-white/60">Optimized substitution degree for maximum cholesterol binding efficiency.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Role of Cholesterol */}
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
                <div className="bg-black/50 rounded-2xl h-[300px] md:h-[400px] border border-white/10 relative overflow-hidden group">
                    <Image
                        src="/images/CYTH_MOA_Graphic_10.18.21-02.png"
                        alt="Healthy Cholesterol Transport"
                        fill
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-700"
                    />
                </div>
            </section>

            {/* When Transport Fails */}
            <section className="py-16 bg-white/5 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1 bg-black rounded-2xl overflow-hidden border border-white/10 relative h-[300px] md:h-[400px]">
                        <Image
                            src="/images/CYTH_Staining2.png"
                            alt="Lysosomal Cholesterol Accumulation"
                            fill
                            className="object-cover opacity-80"
                        />
                        <div className="absolute bottom-4 left-4 bg-black/80 px-3 py-1 rounded text-xs text-red-400 font-mono border border-red-900/50">
                            FIG 2: CHOLESTEROL ACCUMULATION
                        </div>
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

            {/* Scientific Evidence / Mechanism of Action */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-6">Mechanism of Action</h2>
                    <p className="text-xl text-cyclo-white/70 max-w-2xl mx-auto">
                        Trappsol® Cyclo™ bypasses the defective Niemann-Pick protein, directly binding to trapped cholesterol
                        and transporting it out of the lysosome to be metabolized and excreted.
                    </p>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/50 aspect-video max-w-5xl mx-auto mb-20 group">
                    {/* Placeholder for Video/Animation */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Image
                            src="/images/CYTH_MOA_Graphic_10.18.21-02.png"
                            alt="Mechanism of Action Diagram"
                            fill
                            className="object-contain opacity-50 group-hover:opacity-80 transition-opacity"
                        />
                        <div className="z-10 bg-cyclo-teal/20 backdrop-blur-sm p-4 rounded-full border border-cyclo-teal/50">
                            <ArrowRight className="w-8 h-8 text-cyclo-teal" />
                        </div>
                    </div>
                </div>

                {/* Visible Cellular Impact */}
                <h2 className="text-3xl font-bold mb-12 text-center text-white">Visible Cellular Impact</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                        <div className="relative h-64 rounded-xl overflow-hidden border border-white/20 bg-black">
                            <Image src="/images/CYTH_Staining1.png" alt="Healthy Control" fill className="object-contain hover:scale-105 transition-transform duration-700" />
                        </div>
                        <h4 className="font-bold text-cyclo-teal text-center">Healthy Control</h4>
                    </div>
                    <div className="space-y-4">
                        <div className="relative h-64 rounded-xl overflow-hidden border border-white/20 bg-black">
                            <Image src="/images/CYTH_Staining2.png" alt="Disease State" fill className="object-contain hover:scale-105 transition-transform duration-700" />
                        </div>
                        <h4 className="font-bold text-red-400 text-center">Disease State (NPC)</h4>
                    </div>
                    <div className="space-y-4">
                        <div className="relative h-64 rounded-xl overflow-hidden border border-white/20 bg-black">
                            <Image src="/images/CYTH_Staining3.png" alt="Treated with Trappsol" fill className="object-contain hover:scale-105 transition-transform duration-700" />
                        </div>
                        <h4 className="font-bold text-green-400 text-center">Treated with Trappsol®</h4>
                    </div>
                </div>
                <p className="text-center text-cyclo-white/50 text-sm mt-8 max-w-2xl mx-auto font-mono">
                    Filipin staining fluorescence microscopy showing reduction of cholesterol accumulation (filipin-positive inclusions) after treatment.
                </p>
            </section>

            {/* Manufacturing */}
            <section className="bg-white text-cyclo-navy py-20 px-6">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Manufacturing Excellence</h2>
                        <div className="space-y-4 leading-relaxed">
                            <p>
                                Cyclo Therapeutics is committed to the highest standards of quality and compliance.
                                Trappsol® Cyclo™ is manufactured in accordance with Current Good Manufacturing Practices (cGMP).
                            </p>
                            <p>
                                Our manufacturing process is strictly controlled to ensure batch-to-batch consistency, purity, and stability,
                                meeting the rigorous requirements of regulatory agencies worldwide.
                            </p>
                        </div>
                        <div className="mt-8 flex gap-4">
                            <div className="flex items-center gap-2 font-bold px-4 py-2 bg-cyclo-navy/10 rounded-full">
                                <CheckCircle2 className="w-5 h-5 text-cyclo-navy" /> cGMP Compliant
                            </div>
                            <div className="flex items-center gap-2 font-bold px-4 py-2 bg-cyclo-navy/10 rounded-full">
                                <CheckCircle2 className="w-5 h-5 text-cyclo-navy" /> Global Standards
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src="/images/AdobeStock_272166645.jpeg"
                            alt="Pharmaceutical Manufacturing"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
