"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative min-h-screen w-full overflow-hidden flex items-center bg-cyclo-navy">
            {/* Dynamic Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-cyclo-blue/30 via-cyclo-navy to-cyclo-navy opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-cyclo-navy to-transparent" />

                {/* Animated Orbs/Glows */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-cyclo-teal/20 rounded-full blur-[120px]"
                />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center w-full pt-32 md:pt-40 lg:pt-20">

                {/* Left: Typography & Content */}
                <div className="lg:col-span-7 flex flex-col items-start text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <span className="h-[1px] w-12 bg-cyclo-teal"></span>
                            <span className="text-cyclo-teal font-mono text-sm tracking-widest uppercase">
                                Precision Medicine
                            </span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white leading-[0.9] mb-8">
                            Restoring <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyclo-white via-cyclo-teal to-cyclo-blue">
                                Cellular Flow
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-cyclo-white/60 font-light max-w-xl leading-relaxed mb-12 border-l-2 border-white/10 pl-6">
                            We are pioneering cyclodextrin therapeutics to target the root cause of
                            <span className="text-white font-medium"> Niemann-Pick Type C</span> and
                            <span className="text-white font-medium"> Alzheimer's Disease</span>.
                        </p>

                        <div className="flex flex-wrap gap-6">
                            <Link href="/science" className="group relative px-8 py-4 bg-white text-cyclo-navy font-bold text-lg tracking-tight overflow-hidden rounded-sm transition-all hover:pr-12">
                                <span className="relative z-10">Our Science</span>
                                <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0" />
                                <div className="absolute inset-0 bg-cyclo-teal transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left z-0 ease-out duration-300" />
                            </Link>

                            <Link href="/pipeline" className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white rounded-sm hover:bg-white/5 transition-colors group">
                                <span>View Pipeline</span>
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Right: Visual Void / 3D Placeholder */}
                <div className="lg:col-span-5 relative h-[600px] flex items-center justify-center">
                    {/* 
                This area is reserved for a suspended 3D molecule or abstract cell render.
                For now, we create a CSS representation.
             */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, delay: 0.2 }}
                        className="relative w-full h-full"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyclo-blue/20 to-transparent rounded-full blur-3xl animate-pulse" />

                        {/* Abstract Ring */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/10 rounded-full flex items-center justify-center">
                            <div className="w-[300px] h-[300px] border border-cyclo-teal/20 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                                <div className="w-4 h-4 bg-cyclo-teal rounded-full absolute top-0 left-1/2 -translate-x-1/2 shadow-[0_0_20px_#39d4c4]" />
                            </div>
                        </div>

                        <div className="absolute bottom-10 right-0 text-right">
                            <p className="text-sm font-mono text-cyclo-teal">MOLECULAR TARGET</p>
                            <p className="text-4xl font-bold text-white/10 tracking-widest">NPC1</p>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
