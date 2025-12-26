"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ScienceTeaser() {
    return (
        <section id="science" className="py-32 relative overflow-hidden bg-cyclo-navy">
            {/* Background Texture - Clean Lab Grid (Inverted) */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(#39d4c4 1px, transparent 1px)', backgroundSize: '40px 40px' }}
            />

            {/* Subtle Gradient Wash */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyclo-teal/10 via-transparent to-cyclo-blue/20 pointer-events-none" />

            <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
                {/* Content - Left Aligned */}
                <div className="relative z-10">
                    <span className="text-cyclo-teal font-bold font-mono text-sm tracking-widest uppercase mb-4 block">Mechanism of Action</span>
                    <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
                        Targeting the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyclo-teal to-cyclo-blue">
                            Lysosomal Defect
                        </span>
                    </h2>

                    <div className="space-y-8 text-lg text-slate-300 leading-relaxed max-w-xl">
                        <p>
                            In healthy cells, cholesterol is transported freely. In Niemann-Pick Type C, a genetic defect
                            causes cholesterol to accumulate, leading to toxicity.
                        </p>
                        <div className="pl-6 border-l-4 border-cyclo-teal bg-white/5 py-4 pr-4 rounded-r-lg">
                            <p className="italic text-white font-medium">
                                "Trappsol® Cyclo™ acts as a molecular sponge, capturing and transporting cholesterol
                                to restore cellular homeostasis."
                            </p>
                        </div>
                    </div>

                    <div className="mt-12 flex items-center gap-6">
                        <div className="flex -space-x-4">
                            {/* Micro-visuals representing cells */}
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-12 h-12 rounded-full border-2 border-cyclo-navy bg-gradient-to-br from-cyclo-teal to-cyclo-blue flex items-center justify-center text-xs font-bold text-white shadow-md">
                                    Ref
                                </div>
                            ))}
                        </div>
                        <span className="text-sm text-cyclo-teal uppercase tracking-widest font-bold">Published Data</span>
                    </div>
                </div>

                {/* Visual - Right Side Interactive/Abstract */}
                <div className="relative h-[400px] md:h-[600px] w-full bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden shadow-2xl shadow-black/50 group hover:border-cyclo-teal/30 transition-colors">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 z-10" />

                    {/* Abstract Representation of Transport */}
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="absolute bottom-10 left-10 z-20"
                    >
                        <h3 className="text-3xl font-bold text-white mb-2">Trappsol® Cyclo™</h3>
                        <p className="text-cyclo-teal font-bold font-mono mb-2">Molecular Structure</p>
                        <p className="text-slate-400 text-sm max-w-xs">
                            7 glucose units forming a toroidal ring with a hydrophobic cavity and hydrophilic exterior.
                        </p>
                    </motion.div>

                    {/* 3D Molecular Render */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] flex items-center justify-center p-8">
                        <div className="relative w-full h-full max-w-[500px] max-h-[500px]">
                            <Image
                                src="/images/CYTH_MOA_TrapsolCell-04.png"
                                alt="Trappsol Cyclo Molecular Structure"
                                fill
                                className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-1000 brightness-110"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
