"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function ScienceScrollyTelling() {
    return (
        <section className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto bg-white">
            <div className="text-center mb-20 max-w-3xl mx-auto">
                <span className="text-cyclo-teal font-bold tracking-widest uppercase text-sm mb-4 block">The Mechanism</span>
                <h2 className="text-3xl md:text-5xl font-bold text-cyclo-navy mb-6">How Trappsol® Cyclo™ Works</h2>
                <p className="text-xl text-slate-600">
                    A simple, elegant mechanism of action that targets the root cause of lipid accumulation.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 md:gap-12 relative">

                {/* Connecting Line (Desktop) */}
                <div className="hidden lg:block absolute top-[200px] left-[16%] right-[16%] h-1 bg-gradient-to-r from-cyclo-navy/10 via-cyclo-teal/20 to-green-500/20 z-0">
                    <div className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-slate-300" />
                    <div className="absolute top-1/2 -translate-y-1/2 right-0 w-2 h-2 rounded-full bg-slate-300" />
                </div>

                {/* PHASE 1: ENTRY */}
                <StepCard
                    step="01"
                    title="Entry"
                    description="Trappsol® Cyclo™ enters the lysosome, bypassing the defective NPC1 protein transport system."
                    color="border-cyclo-navy"
                >
                    {/* Visual: Ring Entering Lysosome */}
                    <div className="relative w-full h-64 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center border border-slate-100">
                        {/* Lysosome Boundary */}
                        <div className="w-48 h-48 rounded-full border-2 border-dashed border-red-200 flex items-center justify-center bg-red-50/30">
                            {/* Particles (Trapped) */}
                            <div className="absolute w-2 h-2 bg-red-400 rounded-full translate-x-4 translate-y-4 opacity-70" />
                            <div className="absolute w-2 h-2 bg-red-400 rounded-full -translate-x-6 -translate-y-2 opacity-70" />
                            <div className="absolute w-2 h-2 bg-red-400 rounded-full translate-x-2 -translate-y-6 opacity-70" />
                        </div>

                        {/* Ring entering */}
                        <motion.div
                            animate={{ y: [-20, 0, -20] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-12 md:top-16"
                        >
                            <div className="w-16 h-16 rounded-full border-[6px] border-cyclo-blue bg-white/50 backdrop-blur-sm shadow-lg flex items-center justify-center">
                                <ArrowDown className="w-6 h-6 text-cyclo-blue animate-bounce" />
                            </div>
                        </motion.div>
                    </div>
                </StepCard>

                {/* PHASE 2: CAPTURE */}
                <StepCard
                    step="02"
                    title="Capture"
                    description="The hydrophobic cavity acts like a magnet, drawing trapped cholesterol particles away from the lysosomal membrane."
                    color="border-cyclo-teal"
                >
                    {/* Visual: Ring Capturing */}
                    <div className="relative w-full h-64 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center border border-slate-100">
                        {/* Lysosome Boundary */}
                        <div className="w-48 h-48 rounded-full border-2 border-dashed border-cyclo-navy/20 flex items-center justify-center bg-white">

                            {/* Ring in Center */}
                            <div className="relative z-10 w-20 h-20 rounded-full border-[8px] border-cyclo-blue shadow-[0_0_30px_rgba(48,60,162,0.2)] bg-white flex items-center justify-center">
                                {/* Captured Particle */}
                                <motion.div
                                    animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-4 h-4 bg-red-500 rounded-full"
                                />
                            </div>

                            {/* Particles being sucked in */}
                            <motion.div animate={{ scale: [1, 0.5], opacity: [1, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="absolute w-2 h-2 bg-red-400 rounded-full left-12 top-12" />
                            <motion.div animate={{ scale: [1, 0.5], opacity: [1, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} className="absolute w-2 h-2 bg-red-400 rounded-full right-14 bottom-16" />
                            <motion.div animate={{ scale: [1, 0.5], opacity: [1, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }} className="absolute w-2 h-2 bg-red-400 rounded-full top-10 right-12" />

                        </div>
                    </div>
                </StepCard>

                {/* PHASE 3: EFFLUX */}
                <StepCard
                    step="03"
                    title="Efflux"
                    description="The drug-cholesterol complex exits the lysosome, restoring normal cellular function."
                    color="border-green-500"
                >
                    {/* Visual: Ring Leaving */}
                    <div className="relative w-full h-64 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center border border-slate-100">
                        {/* Lysosome Boundary (Clean) */}
                        <div className="w-48 h-48 rounded-full border-2 border-dashed border-green-300 flex items-center justify-center bg-green-50/20">
                            {/* Empty/Clean */}
                            <span className="text-green-600/20 font-bold text-xs uppercase tracking-widest">Safe & Clear</span>
                        </div>

                        {/* Ring leaving */}
                        <motion.div
                            animate={{ y: [0, 40, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute bottom-6"
                        >
                            <div className="w-16 h-16 rounded-full border-[6px] border-cyclo-blue bg-white/50 backdrop-blur-sm shadow-lg flex items-center justify-center">
                                {/* Carrying Payload */}
                                <div className="w-4 h-4 bg-red-500/50 rounded-full" />
                                <ArrowDown className="w-4 h-4 text-cyclo-blue absolute -bottom-6" />
                            </div>
                        </motion.div>
                    </div>
                </StepCard>

            </div>
        </section>
    );
}

function StepCard({ step, title, description, color, children }: { step: string, title: string, description: string, color: string, children: React.ReactNode }) {
    return (
        <div className="relative z-10 bg-white rounded-2xl p-6 border border-slate-200 shadow-xl group hover:-translate-y-2 transition-transform duration-500">
            <div className={`absolute top-0 left-6 w-12 h-1 ${color.replace('border-', 'bg-')}`} />

            <div className="mb-8">
                {children}
            </div>

            <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl font-bold text-slate-200 font-mono">{step}</span>
                <h3 className="text-2xl font-bold text-cyclo-navy">{title}</h3>
            </div>

            <p className="text-slate-600 leading-relaxed min-h-[80px]">
                {description}
            </p>
        </div>
    )
}
