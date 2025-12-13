"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function ScienceTeaser() {
    return (
        <section id="science" className="py-32 relative overflow-hidden bg-gradient-to-br from-cyclo-navy to-[#0F213A]">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(#39d4c4 1px, transparent 1px)', backgroundSize: '40px 40px' }}
            />

            <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                {/* Content - Left Aligned */}
                <div className="relative z-10">
                    <span className="text-cyclo-teal font-mono text-sm tracking-widest uppercase mb-4 block">Mechanism of Action</span>
                    <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
                        Targeting the <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyclo-teal to-blue-400">
                            Lysosomal Defect
                        </span>
                    </h2>

                    <div className="space-y-8 text-lg text-cyclo-white/70 leading-relaxed max-w-xl">
                        <p>
                            In healthy cells, cholesterol is transported freely. In Niemann-Pick Type C, a genetic defect
                            causes cholesterol to accumulate, leading to toxicity.
                        </p>
                        <div className="pl-6 border-l-2 border-cyclo-teal/30">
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
                                <div key={i} className="w-12 h-12 rounded-full border-2 border-cyclo-navy bg-gradient-to-br from-cyclo-teal to-blue-500 flex items-center justify-center text-xs font-bold text-white">
                                    Ref
                                </div>
                            ))}
                        </div>
                        <span className="text-sm text-white/50 uppercase tracking-widest font-semibold">Published Data</span>
                    </div>
                </div>

                {/* Visual - Right Side Interactive/Abstract */}
                <div className="relative h-[600px] w-full bg-white/5 rounded-3xl border border-white/10 overflow-hidden backdrop-blur-sm group">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cyclo-navy/80 z-10" />

                    {/* Abstract Representation of Transport */}
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="absolute bottom-10 left-10 z-20"
                    >
                        <h3 className="text-3xl font-bold text-white mb-2">Trappsol® Cyclo™</h3>
                        <p className="text-cyclo-teal font-mono">Molecular Structure</p>
                    </motion.div>

                    {/* Placeholder for 3D loop */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] opacity-30 group-hover:opacity-100 transition-opacity duration-700">
                        <div className="w-full h-full border-[20px] border-cyclo-teal/20 rounded-full animate-[spin_20s_linear_infinite] border-t-cyclo-teal" />
                    </div>
                </div>
            </div>
        </section>
    );
}
