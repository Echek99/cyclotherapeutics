"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function InteractivePipeline() {
    return (
        <section id="pipeline" className="py-32 bg-cyclo-blue text-white relative overflow-hidden">
            {/* Tech grid overlay */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

            <div className="max-w-[1400px] mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div>
                        <h2 className="text-6xl font-bold mb-4 tracking-tighter">Clinical Pipeline</h2>
                        <p className="text-xl text-white/60 max-w-2xl">
                            Accelerating development for rare and difficult-to-treat diseases.
                        </p>
                    </div>
                    <div className="hidden md:block">
                        <div className="flex items-center gap-2 text-white/40 font-mono text-xs">
                            <div className="w-2 h-2 rounded-full bg-cyclo-teal animate-pulse" />
                            LIVE STATUS UPDATES
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Program 1 */}
                    <div className="group bg-cyclo-navy/90 backdrop-blur-md border border-white/10 p-10 rounded-2xl hover:border-cyclo-teal/50 transition-all duration-300 relative overflow-hidden">
                        <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-cyclo-teal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-4">
                                <span className="inline-block py-1 px-3 bg-white/10 rounded text-xs font-bold uppercase tracking-wider mb-4">Lead Candidate</span>
                                <h3 className="text-3xl font-bold mb-2">NPC Type C</h3>
                                <p className="text-white/50">TransportNPC™ Study</p>
                            </div>

                            <div className="lg:col-span-8 space-y-4">
                                <div className="flex justify-between text-[10px] md:text-xs font-bold tracking-widest uppercase text-white/40 mb-2">
                                    <span>Phase 1</span>
                                    <span>Phase 2</span>
                                    <span className="text-cyclo-teal">Phase 3</span>
                                    <span className="hidden sm:inline">Approval</span>
                                </div>
                                <div className="h-3 bg-white/10 rounded-full overflow-hidden relative">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "75%" }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyclo-blue to-cyclo-teal"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Program 2 */}
                    <div className="group bg-cyclo-navy/90 backdrop-blur-md border border-white/10 p-10 rounded-2xl hover:border-cyclo-teal/50 transition-all duration-300 relative overflow-hidden">
                        <div className="relative z-10 grid lg:grid-cols-12 gap-12 items-center">
                            <div className="lg:col-span-4">
                                <span className="inline-block py-1 px-3 bg-white/5 rounded text-xs font-bold uppercase tracking-wider mb-4 text-white/50">Expansion</span>
                                <h3 className="text-3xl font-bold mb-2">Alzheimer's</h3>
                                <p className="text-white/50">Early Treatment Study</p>
                            </div>

                            <div className="lg:col-span-8 space-y-4">
                                <div className="flex justify-between text-[10px] md:text-xs font-bold tracking-widest uppercase text-white/40 mb-2">
                                    <span>Phase 1</span>
                                    <span className="text-cyclo-teal">Phase 2</span>
                                    <span>Phase 3</span>
                                    <span className="hidden sm:inline">Approval</span>
                                </div>
                                <div className="h-3 bg-white/10 rounded-full overflow-hidden relative">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: "50%" }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyclo-blue to-purple-500"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
