"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Microscope, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function TrappsolContent() {
    return (
        <div className="pt-24 min-h-screen bg-white text-cyclo-navy font-sans">
            {/* Header / Hero Section */}
            <section className="relative py-24 lg:py-32 px-6 max-w-7xl mx-auto overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10"
                    >
                        <div className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-widest text-cyclo-teal uppercase bg-cyclo-teal/10 rounded-full">
                            Proprietary Technology
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] text-cyclo-navy">
                            Trappsol® <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyclo-blue to-cyclo-teal">Cyclo™</span>
                        </h1>
                        <p className="text-xl text-slate-600 max-w-xl leading-relaxed mb-8">
                            A precision-engineered <span className="font-bold text-cyclo-navy">molecular sponge</span>.
                            Our proprietary hydroxypropyl beta cyclodextrin formulation captures and transports cholesterol
                            to restore cellular health in Niemann-Pick Disease Type C and Alzheimer's.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 border border-slate-200 rounded-lg shadow-sm">
                                <ShieldCheck className="w-6 h-6 text-cyclo-teal" />
                                <span className="font-bold text-cyclo-navy text-sm">Proven Safety Profile</span>
                            </div>
                            <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 border border-slate-200 rounded-lg shadow-sm">
                                <Microscope className="w-6 h-6 text-cyclo-blue" />
                                <span className="font-bold text-cyclo-navy text-sm">Optimized Structure</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Hero Visual - Floating Molecule */}
                    <div className="relative h-[400px] lg:h-[600px] flex items-center justify-center">
                        {/* Ambient Glow */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyclo-teal/20 via-transparent to-transparent blur-3xl opacity-60" />

                        <motion.div
                            animate={{
                                y: [-10, 10, -10],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="relative z-10 w-full h-full max-w-[500px]"
                        >
                            <Image
                                src="/images/CYTH_Icon_Float.png"
                                alt="Trappsol Cyclo Molecular Structure"
                                fill
                                className="object-contain drop-shadow-2xl"
                                priority
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Scientific Core: Premium Horizontal Layout */}
            <section className="py-24 px-6 max-w-[1400px] mx-auto border-y border-slate-100 bg-slate-50/30">
                <div className="flex flex-col gap-24">

                    {/* 1. Role of Cholesterol */}
                    <div className="grid lg:grid-cols-12 gap-12 items-center group">
                        <div className="lg:col-span-5 order-1 lg:order-1 relative h-[300px] lg:h-[400px] w-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-lg group-hover:shadow-2xl transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyclo-teal/5 to-transparent mix-blend-multiply" />
                            <Image
                                src="/images/CYTH_MOA_Graphic_10.18.21-02.png"
                                alt="The Role of Cholesterol in a Cell"
                                fill
                                className="object-contain p-8 group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute top-6 left-6 text-6xl font-black text-slate-100 select-none -z-0">01</div>
                        </div>
                        <div className="lg:col-span-7 order-2 lg:order-2">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="h-[1px] w-12 bg-cyclo-teal"></span>
                                <span className="text-cyclo-teal font-bold font-mono text-sm tracking-widest uppercase">Healthy Function</span>
                            </div>
                            <h3 className="text-3xl font-bold text-cyclo-navy mb-6">The Role of Cholesterol in a Cell</h3>
                            <div className="text-lg text-slate-600 leading-relaxed space-y-4">
                                <p>
                                    Cholesterol is an essential component of the cell membrane, a structure which defines an individual cell in the body. It also plays a role in the production of important hormones, like testosterone and progesterone. Because cholesterol is so important to the normal function of our cells, its synthesis and degradation is tightly controlled by an array of cellular processes. When there is an imbalance in cholesterol synthesis or metabolism, cells and organs may not function properly, leading to disease or death.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* 2. The Harm Caused */}
                    <div className="grid lg:grid-cols-12 gap-12 items-center group">
                        <div className="lg:col-span-7 order-2 lg:order-1">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="h-[1px] w-12 bg-red-400"></span>
                                <span className="text-red-500 font-bold font-mono text-sm tracking-widest uppercase">Disease Impact</span>
                            </div>
                            <h3 className="text-3xl font-bold text-cyclo-navy mb-6">The Harm Caused by a Cell’s Inability to Effectively Transport Cholesterol</h3>
                            <div className="text-lg text-slate-600 leading-relaxed space-y-4">
                                <p>
                                    As the body uses cholesterol to perform its necessary functions, it freely transports cholesterol in and out of the cell. However, when there is a defect in the Niemann-Pick gene, the cell is unable to transport cholesterol out of the lysosomes, causing it to build up. This buildup of cholesterol inhibits other cell functions, essentially choking the cell, which leads to cell death, organ dysfunction and death.
                                </p>
                            </div>
                        </div>
                        <div className="lg:col-span-5 order-1 lg:order-2 relative h-[300px] lg:h-[400px] w-full rounded-2xl overflow-hidden border border-red-100 bg-white shadow-lg group-hover:shadow-2xl transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent mix-blend-multiply" />
                            <Image
                                src="/images/CYTH_MOA_Graphic_10.18.21-03.png"
                                alt="The Harm Caused by a Cell’s Inability to Effectively Transport Cholesterol"
                                fill
                                className="object-contain p-8 group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute top-6 right-6 text-6xl font-black text-red-50 select-none -z-0">02</div>
                        </div>
                    </div>

                    {/* 3. Science Behind Trappsol */}
                    <div className="grid lg:grid-cols-12 gap-12 items-center group">
                        <div className="lg:col-span-5 order-1 lg:order-1 relative h-[300px] lg:h-[400px] w-full rounded-2xl overflow-hidden border border-cyclo-blue/20 bg-white shadow-lg group-hover:shadow-2xl transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyclo-blue/5 to-transparent mix-blend-multiply" />
                            <Image
                                src="/images/CYTH_MOA_TrapsolCell-04.png"
                                alt="The Science Behind Trappsol® Cyclo™"
                                fill
                                className="object-contain p-8 group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute top-6 left-6 text-6xl font-black text-cyclo-blue/5 select-none -z-0">03</div>
                        </div>
                        <div className="lg:col-span-7 order-2 lg:order-2">
                            <div className="flex items-center gap-4 mb-4">
                                <span className="h-[1px] w-12 bg-cyclo-blue"></span>
                                <span className="text-cyclo-blue font-bold font-mono text-sm tracking-widest uppercase">The Solution</span>
                            </div>
                            <h3 className="text-3xl font-bold text-cyclo-navy mb-6">The Science Behind Trappsol® Cyclo™</h3>
                            <div className="text-lg text-slate-600 leading-relaxed space-y-4">
                                <p>
                                    Trappsol® Cyclo™ is a proprietary formulation of hydroxypropyl beta cyclodextrin and in multiple clinical studies has shown encouraging results to effectively manage the transportation of cholesterol. Taking the place of the defective NPC1 protein, Trappsol® Cyclo™, with its cyclic structure, facilitates the transport of accumulated cholesterol out of cellular lysosomes so it can be further processed and excreted out of cells.
                                </p>
                                <p>
                                    Trappsol® Cyclo™ is currently being evaluated in clinical trials for the potential treatment of Niemann-Pick Disease Type C1 (NPC), a rare, fatal and progressive genetic disorder and Alzheimer’s disease, an irreversible, progressive neurological disorder, in which high cholesterol is also implicated as a risk factor.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Staining Analysis Section */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center text-cyclo-navy max-w-4xl mx-auto leading-tight">
                    Cholesterol as measured by Filipin staining at Baseline and after 7 doses over 14 weeks
                </h2>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="relative h-64 rounded-xl overflow-hidden border border-slate-200 bg-black shadow-md hover:shadow-xl transition-all duration-500 hover:scale-105">
                        <Image src="/images/CYTH_Staining1.png" alt="Staining Analysis 1" fill className="object-contain" />
                    </div>
                    <div className="relative h-64 rounded-xl overflow-hidden border border-slate-200 bg-black shadow-md hover:shadow-xl transition-all duration-500 hover:scale-105">
                        <Image src="/images/CYTH_Staining2.png" alt="Staining Analysis 2" fill className="object-contain" />
                    </div>
                    <div className="relative h-64 rounded-xl overflow-hidden border border-slate-200 bg-black shadow-md hover:shadow-xl transition-all duration-500 hover:scale-105">
                        <Image src="/images/CYTH_Staining3.png" alt="Staining Analysis 3" fill className="object-contain" />
                    </div>
                </div>

                <p className="text-center text-slate-500 text-lg font-medium">
                    The lack of light blue represents the clearing of cholesterol from cells
                </p>
            </section>

            {/* Manufacturing Excellence */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-widest text-cyclo-blue uppercase bg-cyclo-blue/10 rounded-full">
                            Reliability
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-cyclo-navy">Manufacturing Excellence</h2>
                        <div className="space-y-4 leading-relaxed text-slate-600 text-lg">
                            <p>
                                Quality is not negotiable. Trappsol® Cyclo™ is manufactured in strict accordance with <strong>Current Good Manufacturing Practices (cGMP)</strong>.
                            </p>
                            <p>
                                We control every step of the process to ensure batch-to-batch consistency, purity, and stability, meeting the rigorous requirements of the FDA and EMA.
                            </p>
                        </div>
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <div className="flex items-center gap-2 font-bold px-5 py-3 bg-white border border-slate-200 rounded-full shadow-sm text-cyclo-navy">
                                <CheckCircle2 className="w-5 h-5 text-green-500" /> cGMP Compliant
                            </div>
                            <div className="flex items-center gap-2 font-bold px-5 py-3 bg-white border border-slate-200 rounded-full shadow-sm text-cyclo-navy">
                                <CheckCircle2 className="w-5 h-5 text-green-500" /> Global Standards
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[500px] w-full bg-slate-50 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent opacity-50" />
                        <Image
                            src="/info-images/trappsol-cyclo-vial.png"
                            alt="Trappsol Cyclo - cGMP Manufactured Product"
                            fill
                            className="object-contain p-12 group-hover:scale-105 transition-transform duration-700 drop-shadow-xl"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
